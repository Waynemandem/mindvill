import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const url = process.env.DIRECT_URL;
if (!url) throw new Error("DIRECT_URL is not set. Copy .env.example to .env and fill it in.");

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle", // migration files: commit these
  dialect: "postgresql",
  dbCredentials: { url },
  schemaFilter: ["public"], // never touch Supabase's own auth/storage schemas
  strict: true,             // ask before running destructive changes
  verbose: true,
});
