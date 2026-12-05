import { z } from "zod";
import { getTranslations } from "@/content/translations";
import { LOCALES, type Locale } from "./i18n";
import { BUDGET_CHOICES, LIMITS, SERVICE_CHOICES } from "./types";

// Postgres rejects the NUL character in text, so it would turn into a server error.
const NO_NUL = /^[^\u0000]*$/;
// Name, email and website are single-line fields. A newline would let a visitor fake an extra
// line in the team's WhatsApp message or in the agent's instructions.
const SINGLE_LINE = /^[^\u0000-\u001f\u007f]*$/;

// Browser-side checks (required, maxlength) can be bypassed, so the server always validates.
// Schemas are built per language, so the error messages match the page the visitor is on.
export function newConversationSchema(locale: Locale) {
  const t = getTranslations(locale).api;
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, t.nameRequired)
      .max(LIMITS.nameMax, t.nameTooLong)
      .regex(SINGLE_LINE, t.invalidRequest),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .max(LIMITS.emailMax, t.emailTooLong)
      .regex(SINGLE_LINE, t.invalidRequest)
      .pipe(z.email(t.emailInvalid)),
    website: z
      .string()
      .trim()
      .max(LIMITS.websiteMax, t.websiteTooLong)
      .regex(SINGLE_LINE, t.invalidRequest)
      .default(""),
    service: z.enum(["", ...SERVICE_CHOICES], t.unknownService).default(""),
    budget: z.enum(["", ...BUDGET_CHOICES], t.unknownBudget).default(""),
    message: z
      .string()
      .trim()
      .min(5, t.messageTooShort)
      .max(LIMITS.messageMax, t.messageTooLong)
      .regex(NO_NUL, t.invalidRequest),
    // The language version the visitor wrote from; the agent and emails follow it.
    locale: z.enum(LOCALES, t.invalidRequest).default("cs"),
    // Honeypot: hidden from people, so only bots fill it in.
    fax: z.string().default(""),
  });
}

export function newMessageSchema(locale: Locale) {
  const t = getTranslations(locale).api;
  return z.object({
    content: z
      .string()
      .trim()
      .min(1, t.messageEmpty)
      .max(LIMITS.messageMax, t.messageTooLong)
      .regex(NO_NUL, t.invalidRequest),
  });
}

export function geoCheckSchema(locale: Locale) {
  const t = getTranslations(locale).api;
  return z.object({
    url: z
      .string()
      .trim()
      .min(3, t.websiteRequired)
      .max(LIMITS.websiteMax, t.websiteTooLong)
      .regex(SINGLE_LINE, t.invalidRequest),
  });
}

// Wrong data types (missing field, number instead of text, invalid JSON) only come from
// hand-made requests, so they get one short message instead of zod's English default.
export function validationMessage(error: z.ZodError, locale: Locale): string {
  const issue = error.issues[0];
  return issue.code === "invalid_type"
    ? getTranslations(locale).api.invalidRequest
    : issue.message;
}

// Each message costs LLM money; each geo check makes four outbound requests.
export const ABUSE_LIMITS = {
  conversationsPerIpPerHour: 5,
  conversationsPerDay: 150,
  visitorMessagesPerConversation: 30,
  // Every visitor message also goes to the owners' WhatsApp group, so this caps the flood.
  visitorMessagesPerIpPerHour: 40,
  geoChecksPerIpPerHour: 10,
} as const;
