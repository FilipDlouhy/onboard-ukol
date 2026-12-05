import { z } from "zod";

// Validated on first use, so a missing variable fails with a clear message, not mid-request.
const schema = z.object({
  DATABASE_URL: z.url(),

  ANTHROPIC_API_KEY: z.string().min(1),
  ANTHROPIC_MODEL: z.string().min(1).default("claude-haiku-5-5"),

  // Green API is the WhatsApp gateway; take these values from its console for the instance.
  GREEN_API_URL: z.url(),
  GREEN_API_INSTANCE_ID: z.string().min(1),
  GREEN_API_TOKEN: z.string().min(1),
  WHATSAPP_GROUP_ID: z.string().endsWith("@g.us"),
  // Shared secret that Green API sends in the Authorization header of its webhooks.
  WHATSAPP_WEBHOOK_TOKEN: z.string().min(16),

  APP_SECRET: z.string().min(16),

  // Unset disables /admin. The page is public, so this password is its only guard.
  ADMIN_PASSWORD: z.string().min(12).optional(),

  RESEND_API_KEY: z.string().min(1).optional(),
  EMAIL_FROM: z.string().min(3).optional(),
});

export type Env = z.infer<typeof schema>;

let cached: Env | undefined;

export function env(): Env {
  if (cached) return cached;

  const result = schema.safeParse(process.env);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(
      `Chybná konfigurace prostředí (viz .env.example):\n${problems}`,
    );
  }

  cached = result.data;
  return cached;
}
