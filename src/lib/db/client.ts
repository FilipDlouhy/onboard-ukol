import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "@/lib/env";
import * as schema from "./schema";

// The pool lives on globalThis so hot reload and repeated requests do not create a new one.
const globalForDb = globalThis as unknown as { pool?: Pool };

function getPool(): Pool {
  globalForDb.pool ??= new Pool({
    connectionString: env().DATABASE_URL,
    // A chat turn holds one connection for its lock and uses another for its queries.
    max: 10,
    // Without a limit a request would wait for a free connection until the function is killed.
    connectionTimeoutMillis: 5000,
  });
  return globalForDb.pool;
}

export function db() {
  return drizzle(getPool(), { schema });
}

// Tests and scripts call this so the process can exit.
export async function closeDb() {
  await globalForDb.pool?.end();
  globalForDb.pool = undefined;
}
