import "server-only";
import { createClient } from "./supabase/server";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function apiUrl() {
  const url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) throw new Error("Missing NEXT_PUBLIC_API_URL. See client/.env.example.");
  return url.replace(/\/+$/, "");
}

/**
 * Calls the Mindvill API (Express server) as the signed-in user.
 * The server verifies the token itself, so this only forwards it.
 */
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw new ApiError(401, "unauthenticated", "You are not signed in");

  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${session.access_token}`);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  let res: Response;
  try {
    res = await fetch(`${apiUrl()}${path}`, { ...init, headers, cache: "no-store" });
  } catch {
    throw new ApiError(503, "api_unreachable", "We couldn't reach the Mindvill server");
  }

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const error = body?.error ?? {};
    throw new ApiError(res.status, error.code ?? "error", error.message ?? "Something went wrong");
  }
  return body as T;
}

// ---------- Response types (mirror server/src/db/schema.ts) ----------
export type Profile = {
  id: string;
  email: string;
  fullName: string | null;
  phone: string | null;
  kycStatus: "unverified" | "pending" | "verified" | "rejected";
  createdAt: string;
  updatedAt: string;
};
