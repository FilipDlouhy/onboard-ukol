import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Same precedence as Next.js: shell variables win over .env.local, which wins over .env.
config({ path: [".env.local", ".env"], quiet: true });

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL! },
});
