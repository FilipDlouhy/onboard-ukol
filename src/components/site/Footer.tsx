import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Logo } from "./Header";
import { Container } from "./ui";
import { getTranslations } from "@/content/translations";

export function Footer({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).footer;
  const { site, sources } = getContent(locale);

  return (
    <footer className="py-14">
      <Container>
        <section aria-labelledby={getTranslations(locale).sections.sources}>
          <h2
            id={getTranslations(locale).sections.sources}
            className="text-xl font-extrabold tracking-tight"
          >
            {t.sources}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">{t.intro}</p>
          <ol className="mt-6 grid gap-x-10 gap-y-2 border-t-2 border-ink pt-6 text-sm text-ink-soft md:grid-cols-2">
            {sources.map((source) => (
              <li
                key={source.id}
                id={`${getTranslations(locale).sections.source}-${source.id}`}
                className="flex gap-2 target:bg-accent-soft"
              >
                <span className="font-bold text-accent">[{source.id}]</span>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Logo locale={locale} />
            <span>{site.tagline}</span>
          </div>
          <p className="max-w-xl sm:text-right">{site.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
