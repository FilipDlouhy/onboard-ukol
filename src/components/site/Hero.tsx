import { AnswerSimulator } from "@/components/AnswerSimulator";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { buttonOutline, buttonPrimary, Container } from "./ui";
import { getTranslations } from "@/content/translations";

export function Hero({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).hero;
  const { engines } = getContent(locale);

  return (
    <section>
      <Container className="pb-14 pt-12 lg:pb-20 lg:pt-16">
        <p className="mb-6 text-sm font-bold text-accent">
          GEO · Generative Engine Optimization
        </p>

        <h1 className="max-w-5xl text-[2.7rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-[5.2rem]">
          {t.heading} <span className="text-accent">{t.headingBrand}</span>
        </h1>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div className="border-t-2 border-ink pt-6">
            <p className="text-lg leading-relaxed text-ink-soft">{t.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`#${getTranslations(locale).sections.contact}`}
                className={buttonPrimary}
              >
                {t.primary} <span aria-hidden>→</span>
              </a>
              <a
                href={`#${getTranslations(locale).sections.whatIsGeo}`}
                className={buttonOutline}
              >
                {t.secondary}
              </a>
            </div>

            <p className="mt-5 text-sm text-muted">{t.note}</p>
          </div>

          <AnswerSimulator locale={locale} />
        </div>
      </Container>

      {/* Black band separates the intro from the rest of the page. */}
      <div className="on-dark bg-ink text-white">
        <Container className="flex flex-col gap-3 py-5 text-sm sm:flex-row sm:items-center sm:gap-8">
          <span className="shrink-0 font-bold">{t.engines}</span>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-white/75">
            {engines.map((engine) => (
              <li key={engine}>{engine}</li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
