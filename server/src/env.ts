import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}. See server/.env.example.`);
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  clientUrl: process.env.CLIENT_URL ?? "http://localhost:3000",
  databaseUrl: required("DATABASE_URL"),
  supabaseUrl: required("SUPABASE_URL").replace(/\/+$/, ""),
  // Only for older Supabase projects that sign tokens with a shared secret (HS256).
  // Leave empty for projects using JWT signing keys; tokens are then checked against the JWKS.
  supabaseJwtSecret: process.env.SUPABASE_JWT_SECRET || undefined,
};
