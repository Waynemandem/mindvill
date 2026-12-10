import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "../env.js";
import * as schema from "./schema.js";

// prepare: false is required with Supabase's transaction pooler (port 6543).
const client = postgres(env.databaseUrl, { prepare: false });

export const db = drizzle(client, { schema });
export { schema };
