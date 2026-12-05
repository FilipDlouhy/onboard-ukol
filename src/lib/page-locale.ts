import { notFound } from "next/navigation";
import { locale } from "next/root-params";
import { isLocale, type Locale } from "./i18n";

// Language of the page being rendered, from the app/[locale] folder. Server components only.
// Unlike awaiting `params`, this works inside routes with unknown segments (/k/[token]).
export async function pageLocale(): Promise<Locale> {
  const value = await locale();
  if (!isLocale(value)) notFound();
  return value;
}
