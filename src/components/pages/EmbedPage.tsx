import type { Metadata } from "next";
import { ContactChat } from "@/components/chat/ContactChat";
import { ReportHeight } from "@/components/chat/ReportHeight";
import { homePath, type Locale } from "@/lib/i18n";
import { getTranslations } from "@/content/translations";

export function embedMetadata(locale: Locale): Metadata {
  return {
    title: getTranslations(locale).embedPage.title,
    robots: { index: false, follow: false },
    // The layout's canonical and language links describe the home page, not this one.
    alternates: null,
  };
}

// Loaded as an iframe on third-party sites, so there is no site header or footer.
export function EmbedPage({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).embedPage;
  return (
    <ReportHeight>
      <main className="p-0.5">
        <div className="border-2 border-ink">
          <ContactChat locale={locale} />
        </div>
        <p className="mt-2 text-xs text-muted">
          {t.note}{" "}
          <a
            href={homePath(locale)}
            target="_blank"
            className="underline underline-offset-2"
          >
            {t.about}
          </a>
        </p>
      </main>
    </ReportHeight>
  );
}
