import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";

// Path traversal and malicious payload signature check
const SUSPICIOUS_PATH_PATTERNS = [
  /\.\./,                  // Directory traversal attempt
  /%2e%2e/i,               // Encoded traversal
  /\/\.env/i,              // Environment file probe
  /\/\.git/i,              // Git metadata probe
  /\/wp-admin/i,           // WordPress exploit scanning
  /\/etc\/passwd/i,        // System file probe
  /<script>/i,             // Inline script injection
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Detect and reject malicious traversal or probing patterns immediately (403 Forbidden)
  for (const pattern of SUSPICIOUS_PATH_PATTERNS) {
    if (pattern.test(pathname)) {
      return new NextResponse(
        JSON.stringify({ error: "Access Denied: Malicious pattern detected", code: 403 }),
        { status: 403, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  // 2. IP extraction for Rate Limiting
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

  // Apply rate limit: 120 requests per minute for general routes, 30 for API routes
  const isApiRoute = pathname.startsWith("/api");
  const rateLimitOptions = isApiRoute ? { limit: 30, windowMs: 60000 } : { limit: 120, windowMs: 60000 };

  const rateLimitResult = checkRateLimit(`${clientIp}:${isApiRoute ? "api" : "web"}`, rateLimitOptions);

  if (!rateLimitResult.success) {
    return new NextResponse(
      JSON.stringify({
        error: "Too Many Requests: Rate limit exceeded. Try again later.",
        code: 429,
        retryAfterSeconds: Math.ceil((rateLimitResult.reset - Date.now()) / 1000),
      }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": "60",
          "X-RateLimit-Limit": rateLimitResult.limit.toString(),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": rateLimitResult.reset.toString(),
        },
      }
    );
  }

  // 3. Continue request and attach RateLimit headers to response
  const response = NextResponse.next();
  response.headers.set("X-RateLimit-Limit", rateLimitResult.limit.toString());
  response.headers.set("X-RateLimit-Remaining", rateLimitResult.remaining.toString());
  response.headers.set("X-RateLimit-Reset", rateLimitResult.reset.toString());

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, icon.svg (icons)
     */
    "/((?!_next/static|_next/image|favicon.ico|icon.svg).*)",
  ],
};
