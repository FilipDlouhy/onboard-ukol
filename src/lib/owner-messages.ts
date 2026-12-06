import { site } from "@/content/site";
import type { Conversation } from "./db/schema";
import { conversationPath } from "./i18n";
import { BUDGET_LABELS, SERVICE_LABELS } from "./types";

// WhatsApp formatting (*bold*, _italic_), not Markdown.
const REPLY_HINT =
  "_Odpovězte na tuto zprávu (Odpovědět) a asistent podle vás zákazníkovi napíše._";

const ZERO_WIDTH_SPACE = "\u200B";

// Visitor and model text must not use WhatsApp formatting, or it could pose as the bot's own
// headings. An invisible space after each marker (*bold*, _italic_, ~strike~, `code`) and
// before a line-start quote (>) keeps the text plain while it looks the same.
function plain(text: string): string {
  return text
    .replace(/[*_~`]/g, `$&${ZERO_WIDTH_SPACE}`)
    .replace(/^>/gm, `${ZERO_WIDTH_SPACE}>`);
}

// Keeps long visitor texts from flooding the group chat.
function shorten(text: string, max = 600): string {
  const clean = text.trim();
  return plain(clean.length > max ? `${clean.slice(0, max)}…` : clean);
}

function visitorLine(conversation: Conversation): string {
  // The email stays untouched so it can still be copied and clicked.
  const contact = [
    plain(conversation.name),
    conversation.email,
    conversation.website && plain(conversation.website),
  ];
  const lines = [`👤 ${contact.filter(Boolean).join(" · ")}`];
  // The team reads Czech; this only tells them which language the visitor expects.
  if (conversation.locale === "en") lines.push("🇬🇧 Píše z anglické verze webu");

  const lead = [
    conversation.service && `Zájem: ${SERVICE_LABELS[conversation.service]}`,
    conversation.budget && `Rozpočet: ${BUDGET_LABELS[conversation.budget]}`,
  ].filter(Boolean);
  if (lead.length > 0) lines.push(`📋 ${lead.join(" · ")}`);

  return lines.join("\n");
}

// The team works in Czech, so its link opens the Czech page even for English conversations.
function threadLink(conversation: Conversation): string {
  return `🔗 ${site.url}${conversationPath("cs", conversation.token)}`;
}

export function newConversationMessage(
  conversation: Conversation,
  visitorText: string,
  agentReply: string,
) {
  return [
    `🆕 *Nová poptávka #${conversation.code}*`,
    visitorLine(conversation),
    "",
    `💬 „${shorten(visitorText)}“`,
    "",
    `🤖 Asistent odpověděl: „${shorten(agentReply)}“`,
    "",
    threadLink(conversation),
    REPLY_HINT,
  ].join("\n");
}

export function followUpMessage(
  conversation: Conversation,
  visitorText: string,
  agentReply: string,
) {
  return [
    `💬 *#${conversation.code} · ${plain(conversation.name)}* píše:`,
    `„${shorten(visitorText)}“`,
    "",
    `🤖 Asistent: „${shorten(agentReply)}“`,
    "",
    REPLY_HINT,
  ].join("\n");
}

export function ownerQuestionMessage(
  conversation: Conversation,
  visitorText: string,
  question: string,
) {
  return [
    `❓ *Asistent potřebuje poradit · #${conversation.code}*`,
    visitorLine(conversation),
    "",
    `Zákazník napsal: „${shorten(visitorText)}“`,
    "",
    `*Otázka asistenta:* ${shorten(question)}`,
    "",
    threadLink(conversation),
    "_Odpovězte na tuto zprávu (Odpovědět). Asistent vaši odpověď přeformuluje a pošle zákazníkovi._",
  ].join("\n");
}

export function instructionDeliveredMessage(
  conversation: Conversation,
  agentReply: string,
) {
  return [
    `✅ *#${conversation.code}* – zákazníkovi (${plain(conversation.name)}) jsem napsal:`,
    `„${shorten(agentReply, 900)}“`,
    "",
    "_Chcete něco opravit nebo doplnit? Odpovězte na tuto zprávu._",
  ].join("\n");
}

export function agentFailedMessage(
  conversation: Conversation,
  visitorText: string,
) {
  return [
    `⚠️ *Asistent nedokázal odpovědět · #${conversation.code}*`,
    visitorLine(conversation),
    "",
    `Zákazník napsal: „${shorten(visitorText)}“`,
    "",
    "Zákazník dostal zprávu, že se mu ozvete. Odpovězte na tuto zprávu a asistent ji doručí.",
    threadLink(conversation),
  ].join("\n");
}

export function instructionFailedMessage(conversation: Conversation) {
  return `⚠️ *#${conversation.code}* – vaši odpověď se nepodařilo zpracovat. Zkuste ji prosím poslat znovu.`;
}
