import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Container, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

export function Process({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).process;
  const { processSteps } = getContent(locale);

  return (
    <section
      id={getTranslations(locale).sections.process}
      className="border-t-2 border-ink py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          number="06"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
        />

        <ol className="mt-14 grid gap-10 md:grid-cols-5 md:gap-5">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="border-t-4 border-ink pt-5 first:border-accent"
            >
              <p className="text-sm font-bold text-accent">
                {index + 1}. {step.when}
              </p>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
