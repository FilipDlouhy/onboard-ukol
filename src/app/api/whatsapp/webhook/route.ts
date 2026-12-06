import { after } from "next/server";
import { handleOwnerInstruction } from "@/lib/agent/flows";
import {
  CODE_PATTERN,
  claimWebhookEvent,
  findConversationByCode,
  findConversationByNotification,
} from "@/lib/conversations";
import type { Conversation } from "@/lib/db/schema";
import { env } from "@/lib/env";
import {
  isWebhookAuthorized,
  parseGroupMessage,
  type GroupMessage,
} from "@/lib/whatsapp";

export const maxDuration = 60;

const ok = () => Response.json({ ok: true });

export async function POST(request: Request) {
  if (!isWebhookAuthorized(request.headers.get("authorization"))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const message = parseGroupMessage(await request.json().catch(() => null));
  if (!message) return ok();

  // Only the owners' group may give the bot instructions.
  if (message.chatId !== env().WHATSAPP_GROUP_ID) return ok();

  const conversation = await findTargetConversation(message);
  if (!conversation) return ok();

  // The gateway retries until it gets a 200, so each message is processed only once.
  if (!(await claimWebhookEvent(message.id))) return ok();

  // Respond first: the LLM call takes seconds and the gateway would retry the webhook meanwhile.
  after(() => handleOwnerInstruction(conversation.id, message.text));

  return ok();
}

async function findTargetConversation(
  message: GroupMessage,
): Promise<Conversation | undefined> {
  if (message.quotedMessageId) {
    const byReply = await findConversationByNotification(
      message.quotedMessageId,
    );
    if (byReply) return byReply;
  }

  const code = message.text.match(CODE_PATTERN)?.[1];
  return code ? findConversationByCode(code) : undefined;
}
