import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Cite, Container, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

// Native <details> works without JavaScript and from the keyboard.
export function Faq({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).faq;
  const { faq } = getContent(locale);

  return (
    <section
      id={getTranslations(locale).sections.faq}
      className="py-20 sm:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionHeading
          number="08"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
        />

        <div className="border-t-2 border-ink">
          {faq.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-bold hover:text-accent [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden
                  className="flex size-7 shrink-0 items-center justify-center bg-ink text-lg leading-none text-white group-open:bg-accent"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-ink-soft">
                {item.answer}
                {item.sourceId && <Cite id={item.sourceId} locale={locale} />}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
