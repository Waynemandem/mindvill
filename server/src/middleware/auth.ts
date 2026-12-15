import type { RequestHandler } from "express";
import { verifySupabaseToken } from "../lib/supabase-jwt.js";
import { HttpError } from "../lib/errors.js";

export type AuthUser = {
  id: string; // Supabase Auth user id, same as profiles.id
  email: string | undefined;
  name: string | undefined; // from sign-up or Google; used to fill a new profile
};

declare global {
  namespace Express {
    interface Request {
      auth?: AuthUser;
    }
  }
}

function readBearerToken(header: string | undefined): string | undefined {
  if (!header) return undefined;
  const [scheme, token] = header.split(" ");
  return scheme?.toLowerCase() === "bearer" && token ? token : undefined;
}

function readName(meta: { full_name?: unknown; name?: unknown } | undefined): string | undefined {
  const value = meta?.full_name ?? meta?.name;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().slice(0, 100);
  return trimmed || undefined;
}

/** Rejects the request with 401 unless it carries a valid Supabase access token. */
export const requireAuth: RequestHandler = async (req, _res, next) => {
  const token = readBearerToken(req.headers.authorization);
  if (!token) throw new HttpError(401, "Missing access token", "unauthenticated");

  try {
    const claims = await verifySupabaseToken(token);
    req.auth = { id: claims.sub, email: claims.email, name: readName(claims.user_metadata) };
  } catch (error) {
    // Expired tokens are routine; anything else is usually a config mismatch
    // (SUPABASE_URL or SUPABASE_JWT_SECRET), so say why in the server log.
    const code = (error as { code?: string }).code;
    if (code !== "ERR_JWT_EXPIRED") {
      console.warn(`[auth] Rejected access token: ${error instanceof Error ? error.message : error}`);
    }
    throw new HttpError(401, "Invalid or expired access token", "unauthenticated");
  }
  next();
};

/** Use after requireAuth. Returns the signed-in user or throws. */
export function getAuth(req: Express.Request): AuthUser {
  if (!req.auth) throw new HttpError(401, "Not signed in", "unauthenticated");
  return req.auth;
}
