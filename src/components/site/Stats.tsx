import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Cite, Container, RichText, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

// The only blue section on the page, so the numbers stand out.
export function Stats({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).stats;
  const { stats } = getContent(locale);

  return (
    <section
      id={getTranslations(locale).sections.stats}
      className="on-dark bg-accent py-20 text-white sm:py-28"
    >
      <Container>
        <SectionHeading
          number="02"
          eyebrow={t.eyebrow}
          title={t.title}
          onDark
        />

        <dl className="mt-14 grid border-t-2 border-white sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end border-b border-white/40 py-6 sm:pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <dt className="mt-4 text-[15px] leading-relaxed text-white/85">
                {stat.label}
                <Cite id={stat.sourceId} onDark locale={locale} />
              </dt>
              <dd className="text-6xl font-extrabold leading-none tracking-tight tabular-nums">
                {stat.prefix && <span className="text-3xl">{stat.prefix}</span>}
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-white/80">
          <RichText text={t.note} locale={locale} onDark />
        </p>
      </Container>
    </section>
  );
}
