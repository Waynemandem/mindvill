import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/redirect";

/**
 * Where Google sign-in and Supabase's default email links land.
 * Exchanges the one-time ?code for a session cookie, then continues to ?next.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = safeNext(searchParams.get("next"));

  if (code) {
    const supabase = await createClient();
    // sb_flow_id tells Supabase which pending login this code belongs to (e.g. two tabs)
    const flowId = searchParams.get("sb_flow_id");
    const { error } = await supabase.auth.exchangeCodeForSession(code, flowId ? { flowId } : undefined);
    if (!error) return NextResponse.redirect(new URL(next, origin));
    console.error("Auth callback failed:", error.code, error.message);
  }

  const reason = searchParams.get("error") ? "oauth_failed" : "link_invalid";
  return NextResponse.redirect(new URL(`/login?error=${reason}`, origin));
}
