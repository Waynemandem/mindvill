import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "../env.js";
import * as schema from "./schema.js";

// prepare: false is required with Supabase's transaction pooler (port 6543).
// idle_timeout closes unused connections, so paused Vercel instances don't hold them open.
const client = postgres(env.databaseUrl, { prepare: false, idle_timeout: 20 });

export const db = drizzle(client, { schema });
export { schema };
