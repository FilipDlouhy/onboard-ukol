import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import type { TestProject } from "vitest/node";

// Same migrations as production, so the test database matches the real schema.
export default async function setup(project: TestProject) {
  const url = project.config.env.DATABASE_URL;
  const pool = new Pool({ connectionString: url });
  try {
    await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });
  } catch (error) {
    throw new Error(
      `Testovací databáze není dostupná (${url}). Spusťte ji příkazem: docker compose up -d`,
      {
        cause: error,
      },
    );
  } finally {
    await pool.end();
  }
}
