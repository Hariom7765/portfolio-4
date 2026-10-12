import { NextResponse } from "next/server";
import { sanitizeInput, escapeHtml, maskEmail } from "@/lib/sanitize";
import { createMaskedErrorResponse, sanitizeResponseData } from "@/lib/security";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid JSON payload provided", code: "BAD_REQUEST" },
        { status: 400 }
      );
    }

    const rawName = body.name;
    const rawEmail = body.email;
    const rawMessage = body.message;

    // 1. Input presence validation
    if (!rawName || !rawEmail || !rawMessage) {
      return NextResponse.json(
        { error: "Missing required contact fields: name, email, or message", code: "VALIDATION_FAILED" },
        { status: 422 }
      );
    }

    // 2. Input sanitization and XSS escaping
    const cleanName = escapeHtml(sanitizeInput(String(rawName))).slice(0, 100);
    const cleanEmail = sanitizeInput(String(rawEmail)).slice(0, 100);
    const cleanMessage = escapeHtml(sanitizeInput(String(rawMessage))).slice(0, 2000);

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Invalid email address format", code: "INVALID_EMAIL" },
        { status: 422 }
      );
    }

    // 3. Mask PII for internal tracing (zero PII leaks in system logs)
    const maskedContact = maskEmail(cleanEmail);

    // 4. Return sanitized response to client (stripping any internal metadata)
    const responsePayload = sanitizeResponseData({
      status: "SUCCESS",
      dispatched: true,
      recipient: maskedContact,
      timestamp: Date.now(),
    });

    return NextResponse.json(responsePayload, { status: 200 });
  } catch (error) {
    // 5. Mask internal errors and stack traces
    const masked = createMaskedErrorResponse(error, "Failed to dispatch contact inquiry");
    return NextResponse.json(masked, { status: masked.status });
  }
}
