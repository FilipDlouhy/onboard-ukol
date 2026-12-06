import { GeoCheck } from "@/components/GeoCheck";
import type { Locale } from "@/lib/i18n";
import { Container, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

export function GeoCheckSection({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).geoCheckSection;
  return (
    <section
      id={getTranslations(locale).sections.check}
      className="py-20 sm:py-28"
    >
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            number="05"
            eyebrow={t.eyebrow}
            title={t.title}
            lead={t.lead}
          />
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
            {t.caveat}
          </p>
        </div>

        <GeoCheck locale={locale} />
      </Container>
    </section>
  );
}
