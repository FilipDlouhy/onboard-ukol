import { getTranslations } from "@/content/translations";
import type { Locale } from "./i18n";

export type ConversationStatus = "ai" | "waiting_owner";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

// Client-safe shapes only: internal owner data and WhatsApp message IDs never reach the browser.
export type ConversationView = {
  token: string;
  status: ConversationStatus;
  visitorName: string;
  messages: ChatMessage[];
};

// Shared by the form and server-side validation, so the limits cannot drift apart.
export const LIMITS = {
  nameMax: 80,
  emailMax: 160,
  websiteMax: 200,
  messageMax: 2000,
} as const;

export const SERVICE_CHOICES = ["audit", "ongoing", "pr", "unsure"] as const;
export type ServiceChoice = (typeof SERVICE_CHOICES)[number];

// Czech labels are what the team sees (WhatsApp, admin, agent prompt); texts are in translations.ts.
export const SERVICE_LABELS: Record<ServiceChoice, string> =
  getTranslations("cs").formLabels.service;

// Budget bands must match the pricing shown on the site.
export const BUDGET_CHOICES = [
  "once",
  "monthly-small",
  "monthly-large",
  "unsure",
] as const;
export type BudgetChoice = (typeof BUDGET_CHOICES)[number];

export const BUDGET_LABELS: Record<BudgetChoice, string> =
  getTranslations("cs").formLabels.budget;

export type GeoCheckStatus = "ok" | "warn" | "fail" | "info";

export type GeoCheckItem = {
  id: string;
  label: string;
  status: GeoCheckStatus;
  // Built by us, never copied from the checked site's content.
  detail: string;
};

export type GeoCheckResult = {
  host: string;
  // Texts are written in one language; older stored results have none and are Czech.
  locale?: Locale;
  checkedAt: string;
  items: GeoCheckItem[];
};
