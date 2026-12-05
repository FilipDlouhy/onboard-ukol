// Czech is the default and lives at "/", English at "/en".
// Pages live in app/[locale]; src/proxy.ts maps the Czech URLs onto /cs internally.
export const LOCALES = ["cs", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale);
}

// Path prefix of a language version: "" for Czech, "/en" for English.
export function localePrefix(locale: Locale): string {
  return locale === "cs" ? "" : `/${locale}`;
}

export function homePath(locale: Locale): string {
  return localePrefix(locale) || "/";
}

// The address of the current page in another language: /k/abc → /en/k/abc and back.
// Section anchors differ between languages, so the #hash is not carried over.
export function samePageIn(locale: Locale, pathname: string): string {
  const path = pathname.replace(/^\/en(?=\/|$)/, "");
  return path === "" || path === "/"
    ? homePath(locale)
    : `${localePrefix(locale)}${path}`;
}

// The private conversation page, in the language the conversation was started in.
export function conversationPath(locale: Locale, token: string): string {
  return `${localePrefix(locale)}/k/${token}`;
}

// The chat sends the page language in Accept-Language (see api-client), so API errors match the page.
export function requestLocale(request: Request): Locale {
  return request.headers
    .get("accept-language")
    ?.trim()
    .toLowerCase()
    .startsWith("en")
    ? "en"
    : "cs";
}
