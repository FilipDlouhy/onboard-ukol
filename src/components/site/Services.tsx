import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Container, RichText, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

export function Services({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).services;
  const { services, antiPromises } = getContent(locale);

  return (
    <section
      id={getTranslations(locale).sections.services}
      className="bg-surface py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          number="04"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={<RichText text={t.lead} locale={locale} />}
        />

        <ol className="mt-12 border-t-2 border-ink">
          {services.map((service, index) => (
            <li
              key={service.title}
              className="grid gap-3 border-b border-line py-8 md:grid-cols-[6rem_1fr_1.4fr] md:gap-8"
            >
              <span className="text-5xl font-extrabold leading-none tracking-tight text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight">
                {service.title}
              </h3>
              <div>
                <p className="text-[16px] leading-relaxed text-ink-soft">
                  {service.text}
                </p>
                <p className="mt-3 text-sm font-bold">{service.output}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="on-dark mt-12 bg-ink p-6 text-white sm:p-8">
          <h3 className="text-2xl font-extrabold tracking-tight">
            {t.notDoing}
          </h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {antiPromises.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-[15px] leading-relaxed text-white/85"
              >
                <span aria-hidden className="font-extrabold text-white">
                  ✕
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
