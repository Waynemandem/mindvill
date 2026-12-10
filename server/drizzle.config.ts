import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",            // migration files go here (commit them)
  dialect: "postgresql",
  dbCredentials: { url: process.env.DIRECT_URL! },
  schemaFilter: ["public"],    // leave Supabase's own auth/storage tables alone
});