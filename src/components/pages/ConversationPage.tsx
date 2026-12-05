import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactChat } from "@/components/chat/ContactChat";
import { Header } from "@/components/site/Header";
import { Container } from "@/components/site/ui";
import type { Locale } from "@/lib/i18n";
import { getTranslations } from "@/content/translations";

export function conversationMetadata(locale: Locale): Metadata {
  return {
    title: getTranslations(locale).conversationPage.title,
    // Private conversation: keep it out of search engines and AI answers.
    robots: { index: false, follow: false },
    // The layout's canonical and language links describe the home page, not this one.
    alternates: null,
  };
}

// Opened from the emailed /k/[token] link (or /en/k/[token] for English conversations).
export function ConversationPage({
  locale,
  params,
}: {
  locale: Locale;
  params: Promise<{ token: string }>;
}) {
  const t = getTranslations(locale).conversationPage;
  return (
    <>
      <Header locale={locale} />
      <main className="on-dark min-h-dvh bg-ink py-14 text-white sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-bold">{t.eyebrow}</p>
            <h1 className="mb-10 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {t.heading}
            </h1>
            {/* The token is only known per request, so this part must sit inside Suspense. */}
            <Suspense
              fallback={<p className="text-sm text-white/70">{t.loading}</p>}
            >
              <Thread locale={locale} params={params} />
            </Suspense>
          </div>
        </Container>
      </main>
    </>
  );
}

async function Thread({
  locale,
  params,
}: {
  locale: Locale;
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <ContactChat locale={locale} initialToken={token} />;
}
