/**
 * Enterprise Security & Defense Module
 *
 * Implements:
 * 1. Constant-time comparison (Web-standard, zero Node.js built-ins required).
 * 2. Secure Cookie attributes (HttpOnly, Secure, SameSite=strict).
 * 3. Outgoing response sanitization (strips hashes, secrets, internal columns).
 * 4. Error masking (suppresses internal database details and stack traces).
 * 5. IDOR & RBAC access validation guards.
 */

const textEncoder = new TextEncoder();

// Production-ready cookie configuration
export const SECURE_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // 7 days
};

/**
 * Constant-time string comparison to defend against timing attacks on tokens / secrets.
 * Uses pure Uint8Array XOR accumulation for full Cloudflare Workers compatibility.
 */
export function timingSafeEqual(a: string, b: string): boolean {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = textEncoder.encode(a);
  const bufB = textEncoder.encode(b);
  const maxLen = Math.max(bufA.length, bufB.length);
  let diff = bufA.length ^ bufB.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (bufA[i] ?? 0) ^ (bufB[i] ?? 0);
  }
  return diff === 0;
}

/**
 * Strips sensitive internal keys (passwords, hashes, tokens, database secrets)
 * from any object before returning it to the client.
 */
const SENSITIVE_PROPERTY_NAMES = new Set([
  "password",
  "password_hash",
  "hash",
  "salt",
  "secret",
  "token",
  "service_role",
  "api_key",
  "private_key",
  "ssn",
  "credit_card",
]);

export function sanitizeResponseData<T>(data: T): T {
  if (data === null || data === undefined) return data;

  if (Array.isArray(data)) {
    return data.map((item) => sanitizeResponseData(item)) as unknown as T;
  }

  if (typeof data === "object") {
    const cleanObj: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      if (SENSITIVE_PROPERTY_NAMES.has(key.toLowerCase())) {
        // Strip sensitive field
        continue;
      }
      cleanObj[key] = sanitizeResponseData(value);
    }
    return cleanObj as T;
  }

  return data;
}

/**
 * Standardized error masking:
 * Hides raw database error dumps, system paths, and stack traces from the client.
 */
export function createMaskedErrorResponse(error: unknown, fallbackMessage = "Internal Server Error") {
  const isProduction = process.env.NODE_ENV === "production";

  if (!isProduction && error instanceof Error) {
    // In local development only, return sanitized message without secret credentials
    return {
      error: error.message.replace(/(password|secret|key|token)=[^&\s]+/gi, "$1=[REDACTED]"),
      code: "DEV_ERROR",
      status: 500,
    };
  }

  // In production, ALWAYS mask backend internals completely
  return {
    error: fallbackMessage,
    code: "SERVER_ERROR",
    status: 500,
  };
}

/**
 * IDOR (Insecure Direct Object Reference) & Tenant Ownership Validator
 * Ensures that the requesting session owns the target entity before granting access.
 */
export function validateResourceOwnership(
  sessionUserId: string,
  resourceOwnerId: string
): { authorized: boolean; reason?: string } {
  if (!sessionUserId || !resourceOwnerId) {
    return { authorized: false, reason: "Unauthorized: Missing session or resource identity" };
  }

  if (!timingSafeEqual(sessionUserId, resourceOwnerId)) {
    return { authorized: false, reason: "Forbidden: Cannot access or mutate another user's records (IDOR protection)" };
  }

  return { authorized: true };
}

/**
 * Role-Based Access Control (RBAC) Guard
 * Validates role hierarchies before granting administrative operations.
 */
export function validateUserRole(
  userRole: string,
  requiredRole: "admin" | "moderator" | "user"
): boolean {
  const roleHierarchy: Record<string, number> = {
    user: 1,
    moderator: 2,
    admin: 3,
  };

  const userLevel = roleHierarchy[userRole.toLowerCase()] || 0;
  const requiredLevel = roleHierarchy[requiredRole.toLowerCase()] || 99;

  return userLevel >= requiredLevel;
}
