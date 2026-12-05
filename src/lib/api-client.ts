import type { Locale } from "./i18n";
import type {
  BudgetChoice,
  ConversationView,
  GeoCheckResult,
  ServiceChoice,
} from "./types";
import { getTranslations } from "@/content/translations";

// Errors always carry a message in the page language, so callers can show it as-is.
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

async function request<T>(
  locale: Locale,
  url: string,
  init?: RequestInit,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      // The server answers errors in this language (see requestLocale).
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": locale,
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(getTranslations(locale).clientErrors.offline, 0);
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      body?.error ?? getTranslations(locale).clientErrors.unknown,
      response.status,
    );
  }
  return body as T;
}

async function requestConversation(
  locale: Locale,
  url: string,
  init?: RequestInit,
): Promise<ConversationView> {
  return (await request<{ conversation: ConversationView }>(locale, url, init))
    .conversation;
}

export type NewConversationInput = {
  name: string;
  email: string;
  website: string;
  // Empty string means "not selected", not null.
  service: ServiceChoice | "";
  budget: BudgetChoice | "";
  message: string;
  // Honeypot: hidden from people, so only a bot fills it in.
  fax: string;
};

export function createConversation(
  locale: Locale,
  input: NewConversationInput,
) {
  return requestConversation(locale, "/api/conversations", {
    method: "POST",
    body: JSON.stringify({ ...input, locale }),
  });
}

export function fetchConversation(locale: Locale, token: string) {
  return requestConversation(locale, `/api/conversations/${token}`);
}

export function sendMessage(locale: Locale, token: string, content: string) {
  return requestConversation(locale, `/api/conversations/${token}/messages`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}

export async function runGeoCheck(
  locale: Locale,
  url: string,
): Promise<GeoCheckResult> {
  const body = await request<{ result: GeoCheckResult }>(
    locale,
    "/api/geo-check",
    {
      method: "POST",
      body: JSON.stringify({ url }),
    },
  );
  return body.result;
}
