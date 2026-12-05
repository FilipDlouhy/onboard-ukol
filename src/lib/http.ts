import { createHmac } from "node:crypto";
import {
  findConversationByToken,
  listMessages,
  toConversationView,
} from "./conversations";
import { env } from "./env";
import type { ConversationView } from "./types";

export function jsonError(message: string, status: number): Response {
  return Response.json({ error: message }, { status });
}

// Only an HMAC of the IP is kept, since the raw address is personal data.
export function hashClientIp(request: Request): string {
  // On Vercel the real client address is the first x-forwarded-for entry.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return createHmac("sha256", env().APP_SECRET).update(ip).digest("hex");
}

export async function loadConversationView(
  token: string,
): Promise<ConversationView | null> {
  const conversation = await findConversationByToken(token);
  if (!conversation) return null;
  return toConversationView(conversation, await listMessages(conversation.id));
}
