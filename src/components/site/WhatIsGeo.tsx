import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Cite, Container, RichText, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

export function WhatIsGeo({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).whatIsGeo;
  const { comparison } = getContent(locale);

  return (
    <section
      id={getTranslations(locale).sections.whatIsGeo}
      className="py-20 sm:py-28"
    >
      <Container>
        <SectionHeading number="01" eyebrow={t.eyebrow} title={t.title} />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="space-y-4 text-[17px] leading-relaxed text-ink-soft">
            {t.paragraphs.map((paragraph, index) => (
              <p key={index}>
                <RichText text={paragraph} locale={locale} />
              </p>
            ))}
          </div>

          <div>
            <table className="w-full border-2 border-ink text-left text-[15px]">
              <caption className="sr-only">{t.caption}</caption>
              <thead>
                <tr className="bg-ink text-white">
                  <th scope="col" className="w-[22%] px-4 py-3 sm:px-5">
                    <span className="sr-only">{t.area}</span>
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold sm:px-5">
                    SEO
                  </th>
                  <th
                    scope="col"
                    className="bg-accent px-4 py-3 font-bold sm:px-5"
                  >
                    GEO
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row) => (
                  <tr
                    key={row.topic}
                    className="border-t border-line align-top"
                  >
                    <th scope="row" className="px-4 py-4 font-bold sm:px-5">
                      {row.topic}
                    </th>
                    <td className="px-4 py-4 text-ink-soft sm:px-5">
                      {row.seo}
                    </td>
                    <td className="bg-accent-soft px-4 py-4 sm:px-5">
                      {row.geo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {comparison.note}
              <Cite id={comparison.noteSourceId} locale={locale} />
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
