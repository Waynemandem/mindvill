import type { RequestHandler } from "express";
import { verifySupabaseToken } from "../lib/supabase-jwt.js";
import { HttpError } from "../lib/errors.js";

export type AuthUser = {
  id: string; // Supabase Auth user id, same as profiles.id
  email: string | undefined;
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

/** Rejects the request with 401 unless it carries a valid Supabase access token. */
export const requireAuth: RequestHandler = async (req, _res, next) => {
  const token = readBearerToken(req.headers.authorization);
  if (!token) throw new HttpError(401, "Missing access token", "unauthenticated");

  try {
    const claims = await verifySupabaseToken(token);
    req.auth = { id: claims.sub, email: claims.email };
  } catch {
    throw new HttpError(401, "Invalid or expired access token", "unauthenticated");
  }
  next();
};

/** Use after requireAuth. Returns the signed-in user or throws. */
export function getAuth(req: Express.Request): AuthUser {
  if (!req.auth) throw new HttpError(401, "Not signed in", "unauthenticated");
  return req.auth;
}
