import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Container, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

export function Audiences({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).audiences;
  const { audiences } = getContent(locale);

  return (
    <section
      id={getTranslations(locale).sections.audiences}
      className="py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          number="03"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
        />

        <div className="mt-12 grid border-t-2 border-ink md:grid-cols-3">
          {audiences.map((audience) => (
            <article
              key={audience.title}
              className="flex flex-col border-b border-line py-8 md:border-b-0 md:border-l md:px-7 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <h3 className="text-2xl font-extrabold tracking-tight">
                {audience.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">
                {audience.text}
              </p>
              <p className="mt-6 border-l-4 border-accent pl-4 text-[15px] font-semibold leading-snug">
                {audience.example}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-3xl bg-surface px-5 py-4 text-[15px] leading-relaxed text-ink-soft">
          <strong className="text-ink">{t.notYetTitle}</strong> {t.notYet}
        </p>
      </Container>
    </section>
  );
}
