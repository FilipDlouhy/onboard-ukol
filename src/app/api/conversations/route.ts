import { after } from "next/server";
import { announceVisitorTurn, handleVisitorMessage } from "@/lib/agent/flows";
import {
  countConversationsFromIp,
  countConversationsSince,
  createConversation,
  withNewConversationLock,
} from "@/lib/conversations";
import { sendConversationStartedEmail } from "@/lib/email";
import { getTranslations } from "@/content/translations";
import { hashClientIp, jsonError, loadConversationView } from "@/lib/http";
import { requestLocale } from "@/lib/i18n";
import {
  ABUSE_LIMITS,
  newConversationSchema,
  validationMessage,
} from "@/lib/validation";

// LLM calls can run longer than the default function timeout.
export const maxDuration = 60;

export async function POST(request: Request) {
  const locale = requestLocale(request);
  const t = getTranslations(locale).api;

  const parsed = newConversationSchema(locale).safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success)
    return jsonError(validationMessage(parsed.error, locale), 400);

  const {
    name,
    email,
    website,
    service,
    budget,
    message,
    fax,
    locale: conversationLocale,
  } = parsed.data;
  // A filled honeypot means a bot; answer with a generic error.
  if (fax) return jsonError(t.notSent, 400);

  const ipHash = hashClientIp(request);
  const conversation = await withNewConversationLock(async () => {
    if (
      (await countConversationsFromIp(ipHash, 60)) >=
      ABUSE_LIMITS.conversationsPerIpPerHour
    ) {
      return jsonError(t.tooManyConversations, 429);
    }
    if (
      (await countConversationsSince(24 * 60)) >=
      ABUSE_LIMITS.conversationsPerDay
    ) {
      return jsonError(t.tooBusyToday, 503);
    }
    return createConversation({
      name,
      email,
      // Store empty optional fields as null, meaning "not provided".
      website: website || null,
      service: service || null,
      budget: budget || null,
      ipHash,
      locale: conversationLocale,
    });
  });
  // A limit was hit; the lock callback already built the error response.
  if (conversation instanceof Response) return conversation;
  const turn = await handleVisitorMessage(conversation, message, true);

  // Owner notifications and the confirmation email go out after the visitor's response.
  after(async () => {
    await announceVisitorTurn(conversation, turn);
    try {
      await sendConversationStartedEmail(conversation);
    } catch (error) {
      console.error(
        `[email] Potvrzení se nepodařilo odeslat (#${conversation.code}):`,
        error,
      );
    }
  });

  return Response.json(
    { conversation: await loadConversationView(conversation.token) },
    { status: 201 },
  );
}
