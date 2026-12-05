import { Resend } from "resend";
import { site } from "@/content/site";
import { getTranslations } from "@/content/translations";
import type { Conversation } from "./db/schema";
import { env } from "./env";
import { conversationPath } from "./i18n";

function threadUrl(conversation: Conversation): string {
  return `${site.url}${conversationPath(conversation.locale, conversation.token)}`;
}

async function send(to: string, subject: string, text: string) {
  const { RESEND_API_KEY, EMAIL_FROM } = env();
  if (!RESEND_API_KEY || !EMAIL_FROM) {
    console.info(
      `[email] Přeskočeno (není nastaven RESEND_API_KEY / EMAIL_FROM): ${subject}`,
    );
    return;
  }

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: EMAIL_FROM,
    to,
    subject,
    text,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}

export async function sendConversationStartedEmail(conversation: Conversation) {
  const t = getTranslations(conversation.locale).email;
  await send(
    conversation.email,
    t.startedSubject,
    t.startedBody(threadUrl(conversation)),
  );
}

// Sent after the owner's instruction, when the visitor may have already left the chat page.
export async function sendNewReplyEmail(
  conversation: Conversation,
  reply: string,
) {
  const t = getTranslations(conversation.locale).email;
  await send(
    conversation.email,
    t.replySubject,
    t.replyBody(reply, threadUrl(conversation)),
  );
}
