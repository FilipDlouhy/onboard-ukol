import { after } from "next/server";
import { announceVisitorTurn, handleVisitorMessage } from "@/lib/agent/flows";
import {
  countVisitorMessagesFromIp,
  findConversationByToken,
  listMessages,
  withConversationLock,
} from "@/lib/conversations";
import { getTranslations } from "@/content/translations";
import { requestLocale } from "@/lib/i18n";
import { jsonError, loadConversationView } from "@/lib/http";
import {
  ABUSE_LIMITS,
  newMessageSchema,
  validationMessage,
} from "@/lib/validation";

// LLM calls can run longer than the default function timeout.
export const maxDuration = 60;

export async function POST(
  request: Request,
  context: RouteContext<"/api/conversations/[token]/messages">,
) {
  const { token } = await context.params;

  const locale = requestLocale(request);
  const t = getTranslations(locale).api;

  const parsed = newMessageSchema(locale).safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success)
    return jsonError(validationMessage(parsed.error, locale), 400);

  const conversation = await findConversationByToken(token);
  if (!conversation) return jsonError(t.conversationNotFound, 404);

  // One message at a time: the chat waits for the reply, so a second one is a double submit or a script.
  // The limits are checked inside the lock so parallel requests cannot slip past them.
  const result = await withConversationLock(conversation.id, async () => {
    const history = await listMessages(conversation.id);
    const visitorMessages = history.filter(
      (message) => message.role === "user",
    ).length;
    if (visitorMessages >= ABUSE_LIMITS.visitorMessagesPerConversation) {
      return jsonError(t.conversationTooLong, 429);
    }
    const fromIp = await countVisitorMessagesFromIp(conversation.ipHash, 60);
    if (fromIp >= ABUSE_LIMITS.visitorMessagesPerIpPerHour) {
      return jsonError(t.tooManyMessages, 429);
    }

    const turn = await handleVisitorMessage(
      conversation,
      parsed.data.content,
      false,
    );
    after(() => announceVisitorTurn(conversation, turn));
    return Response.json({ conversation: await loadConversationView(token) });
  });

  return result ?? jsonError(t.stillAnswering, 409);
}
