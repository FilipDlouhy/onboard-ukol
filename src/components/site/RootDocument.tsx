import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { getContent } from "@/content";
import { homePath, type Locale } from "@/lib/i18n";
import { getTranslations } from "@/content/translations";
import { PrivateAnalytics } from "./PrivateAnalytics";

// One variable font for all weights; latin-ext is required for Czech diacritics.
export const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
});

// hreflang links tell search engines the two pages are translations of each other.
export function siteMetadata(locale: Locale): Metadata {
  const { site } = getContent(locale);
  const title = `${site.name} – ${getTranslations(locale).metaTitle}`;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description: site.description,
    alternates: {
      canonical: homePath(locale),
      languages: {
        cs: homePath("cs"),
        en: homePath("en"),
        "x-default": homePath("cs"),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "cs_CZ",
      siteName: site.name,
      title,
      description: site.description,
      url: homePath(locale),
    },
    twitter: { card: "summary_large_image" },
  };
}

export const siteViewport: Viewport = {
  themeColor: "#ffffff",
};

// Rendered by app/[locale]/layout.tsx, so <html lang> is right for screen readers and search.
export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={locale} className={`${archivo.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        {children}
        <PrivateAnalytics />
      </body>
    </html>
  );
}
