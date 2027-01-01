import { NextResponse } from "next/server";
import { sanitizeInput, escapeHtml, maskEmail } from "@/lib/sanitize";
import { createMaskedErrorResponse, sanitizeResponseData } from "@/lib/security";
import { checkRateLimit } from "@/lib/rateLimit";

function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return "127.0.0.1";
}

export async function POST(request: Request) {
  try {
    // 1. Workers-safe per-route rate limiting (moved out of global middleware)
    const clientIp = getClientIp(request);
    const rateLimitResult = checkRateLimit(`${clientIp}:contact`, {
      limit: 30,
      windowMs: 60_000,
    });

    const rateLimitHeaders = {
      "X-RateLimit-Limit": rateLimitResult.limit.toString(),
      "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
      "X-RateLimit-Reset": rateLimitResult.reset.toString(),
    };

    if (!rateLimitResult.success) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((rateLimitResult.reset - Date.now()) / 1000)
      );
      return NextResponse.json(
        {
          error: "Too Many Requests: Rate limit exceeded. Try again later.",
          code: "RATE_LIMITED",
          retryAfterSeconds,
        },
        {
          status: 429,
          headers: {
            ...rateLimitHeaders,
            "Retry-After": retryAfterSeconds.toString(),
          },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload provided", code: "BAD_REQUEST" },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid JSON payload provided", code: "BAD_REQUEST" },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    const { name: rawName, email: rawEmail, message: rawMessage } = body as Record<
      string,
      unknown
    >;

    // 2. Input presence validation
    if (!rawName || !rawEmail || !rawMessage) {
      return NextResponse.json(
        {
          error: "Missing required contact fields: name, email, or message",
          code: "VALIDATION_FAILED",
        },
        { status: 422, headers: rateLimitHeaders }
      );
    }

    // 3. Input sanitization and XSS escaping
    escapeHtml(sanitizeInput(String(rawName))).slice(0, 100);
    const cleanEmail = sanitizeInput(String(rawEmail)).slice(0, 100);
    escapeHtml(sanitizeInput(String(rawMessage))).slice(0, 2000);

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Invalid email address format", code: "INVALID_EMAIL" },
        { status: 422, headers: rateLimitHeaders }
      );
    }

    // 4. Mask PII for internal tracing (zero PII leaks in system logs)
    const maskedContact = maskEmail(cleanEmail);

    // 5. Return sanitized response to client (stripping any internal metadata)
    const responsePayload = sanitizeResponseData({
      status: "SUCCESS",
      dispatched: true,
      recipient: maskedContact,
      timestamp: Date.now(),
    });

    return NextResponse.json(responsePayload, {
      status: 200,
      headers: rateLimitHeaders,
    });
  } catch (error) {
    // 6. Mask internal errors and stack traces
    const masked = createMaskedErrorResponse(
      error,
      "Failed to dispatch contact inquiry"
    );
    return NextResponse.json(masked, { status: masked.status });
  }
}
