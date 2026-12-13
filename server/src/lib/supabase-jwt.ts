import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import { env } from "../env.js";

const issuer = `${env.supabaseUrl}/auth/v1`;

// Newer Supabase projects sign tokens with asymmetric keys published at this URL.
// jose caches the keys and refetches them when Supabase rotates them.
const jwks = createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`));

// Older projects sign with a shared secret instead.
const legacySecret = env.supabaseJwtSecret
  ? new TextEncoder().encode(env.supabaseJwtSecret)
  : undefined;

export type SupabaseClaims = JWTPayload & {
  sub: string;
  email?: string;
  phone?: string;
  role?: string;
  // Set at sign-up (full_name) or by Google (full_name / name)
  user_metadata?: { full_name?: unknown; name?: unknown };
};

/** Verifies a Supabase access token. Throws if it is invalid, expired or not from our project. */
export async function verifySupabaseToken(token: string): Promise<SupabaseClaims> {
  const options = { issuer, audience: "authenticated" };
  const { payload } = legacySecret
    ? await jwtVerify(token, legacySecret, { ...options, algorithms: ["HS256"] })
    : await jwtVerify(token, jwks, options);

  if (typeof payload.sub !== "string" || payload.role !== "authenticated") {
    throw new Error("Token is not for a signed-in user");
  }
  return payload as SupabaseClaims;
}
