import {
  RootDocument,
  siteMetadata,
  siteViewport,
} from "@/components/site/RootDocument";
import { LOCALES } from "@/lib/i18n";
import { pageLocale } from "@/lib/page-locale";
import "../globals.css";

// One root layout for both languages; the locale comes from the URL (see src/proxy.ts).
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata() {
  return siteMetadata(await pageLocale());
}

export const viewport = siteViewport;

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  return <RootDocument locale={await pageLocale()}>{children}</RootDocument>;
}
