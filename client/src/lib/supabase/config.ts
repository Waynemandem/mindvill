// NEXT_PUBLIC_ values are written into the browser bundle at build time,
// so they must be referenced literally (no process.env[name]).
export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. See client/.env.example.",
    );
  }
  return { url, key };
}
