import { ContactChat } from "@/components/chat/ContactChat";
import type { Locale } from "@/lib/i18n";
import { Container, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

export function Contact({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).contact;
  return (
    <section
      id={getTranslations(locale).sections.contact}
      className="on-dark bg-ink py-20 text-white sm:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <SectionHeading
            number="09"
            eyebrow={t.eyebrow}
            title={t.title}
            lead={t.lead}
            onDark
          />

          <ol className="mt-10 border-t border-white/25">
            {t.steps.map((step, index) => (
              <li
                key={step}
                className="flex gap-4 border-b border-white/25 py-4 text-[15px] leading-relaxed text-white/85"
              >
                <span className="flex size-7 shrink-0 items-center justify-center bg-accent text-sm font-bold text-white">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <ContactChat locale={locale} />
      </Container>
    </section>
  );
}
