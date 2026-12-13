import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";

export type CurrentUser = {
  id: string;
  email: string | undefined;
};

/**
 * The signed-in user, verified from their token. Redirects to /login if there is none.
 * Call it in every protected page, Server Action and Route Handler: proxy.ts only
 * guards navigation, it is not a security boundary on its own.
 */
export async function getCurrentUser(): Promise<CurrentUser> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) redirect("/login");

  return { id: claims.sub, email: typeof claims.email === "string" ? claims.email : undefined };
}
