import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // Test env: a separate geo_test database and no real external services.
    env: {
      DATABASE_URL: "postgres://geo:geo@localhost:54329/geo_test",
      ANTHROPIC_API_KEY: "test-key",
      GREEN_API_URL: "http://localhost:9",
      GREEN_API_INSTANCE_ID: "1101000001",
      GREEN_API_TOKEN: "test-token",
      WHATSAPP_GROUP_ID: "120363000000000000@g.us",
      WHATSAPP_WEBHOOK_TOKEN: "test-webhook-token-0000",
      APP_SECRET: "test-app-secret-0000",
      ADMIN_PASSWORD: "test-admin-heslo",
    },
    globalSetup: "./tests/global-setup.ts",
    // Tests share one database, so files must run one after another.
    fileParallelism: false,
  },
});
