/**
 * Server-Side Environment Variable Isolation & Security Module
 * 
 * Enforces runtime validation and key isolation.
 * Prevents server-only secrets from ever leaking into client components.
 */

// List of forbidden patterns that must NEVER be prefixed with NEXT_PUBLIC_
const SERVER_ONLY_KEY_NAMES = [
  "SECRET",
  "PRIVATE_KEY",
  "DATABASE_URL",
  "API_KEY",
  "AUTH_TOKEN",
  "STRIPE_SECRET",
  "WEBHOOK_SECRET",
  "SERVICE_ROLE",
] as const;

export function validateEnvironmentSecurity(): { secure: boolean; errors: string[] } {
  const errors: string[] = [];

  // Inspect all client-exposed environment variables
  if (typeof process !== "undefined" && process.env) {
    for (const [key] of Object.entries(process.env)) {
      if (key.startsWith("NEXT_PUBLIC_")) {
        const uppercaseKey = key.toUpperCase();
        for (const forbidden of SERVER_ONLY_KEY_NAMES) {
          if (uppercaseKey.includes(forbidden)) {
            errors.push(
              `SECURITY BREACH: Server secret '${key}' is prefixed with 'NEXT_PUBLIC_'. This will expose secrets to client browser bundles!`
            );
          }
        }
      }
    }
  }

  return {
    secure: errors.length === 0,
    errors,
  };
}

export const serverEnv = {
  isProduction: process.env.NODE_ENV === "production",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  // Safe accessor function for server-only environment secrets
  getServerSecret(key: string): string | undefined {
    if (typeof window !== "undefined") {
      throw new Error(
        `SECURITY VIOLATION: Attempted to access server secret '${key}' from client runtime!`
      );
    }
    return process.env[key];
  },
};
