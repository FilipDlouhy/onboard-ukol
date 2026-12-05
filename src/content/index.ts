import type { Locale } from "@/lib/i18n";
import { cs, type SiteContent } from "./site";
import { en } from "./site-en";

// Page content in the requested language. The agent's knowledge base always uses Czech (site.ts).
export function getContent(locale: Locale): SiteContent {
  return locale === "en" ? en : cs;
}
