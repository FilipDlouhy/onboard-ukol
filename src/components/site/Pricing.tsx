import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { buttonOutline, buttonPrimary, Container, SectionHeading } from "./ui";
import { getTranslations } from "@/content/translations";

export function Pricing({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).pricing;
  const { pricing, pricingNote } = getContent(locale);

  return (
    <section
      id={getTranslations(locale).sections.pricing}
      className="bg-surface py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          number="07"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
        />

        <div className="mt-12 grid border-2 border-ink bg-white lg:grid-cols-3">
          {pricing.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col border-ink p-7 not-last:border-b-2 lg:not-last:border-b-0 lg:not-last:border-r-2 ${
                plan.highlighted ? "on-dark bg-ink text-white" : ""
              }`}
            >
              {plan.highlighted && (
                <p className="mb-4 w-fit bg-accent px-2.5 py-1 text-sm font-bold text-white">
                  {t.popular}
                </p>
              )}
              <h3 className="text-2xl font-extrabold tracking-tight">
                {plan.name}
              </h3>
              <p
                className={`mt-2 text-[15px] ${plan.highlighted ? "text-white/70" : "text-muted"}`}
              >
                {plan.description}
              </p>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                <span className="text-4xl font-extrabold tracking-tight">
                  {plan.price}
                </span>
                <span
                  className={`text-sm ${plan.highlighted ? "text-white/70" : "text-muted"}`}
                >
                  {plan.period}
                </span>
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 text-[15px]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className={`font-bold ${plan.highlighted ? "text-white" : "text-accent"}`}
                    >
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={`#${getTranslations(locale).sections.contact}`}
                className={`mt-8 ${plan.highlighted ? buttonPrimary : buttonOutline}`}
              >
                {t.cta}
              </a>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted">{pricingNote}</p>
      </Container>
    </section>
  );
}
