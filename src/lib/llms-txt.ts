import { getContent } from "@/content";
import { getTranslations } from "@/content/translations";
import { homePath, localePrefix, type Locale } from "./i18n";

const OTHER: Record<Locale, Locale> = { cs: "en", en: "cs" };

// Built from the same data as the page, so the two cannot drift apart.
// No measured effect on AI citations yet, but it costs nothing, so we ship it.
// Czech at /llms.txt (the standard address), English at /en/llms.txt.
export function llmsTxt(locale: Locale): Response {
  const t = getTranslations(locale).llmsTxt;
  const {
    site,
    comparison,
    audiences,
    services,
    processSteps,
    pricing,
    pricingNote,
    faq,
    sources,
  } = getContent(locale);
  const contact = `${site.url}${homePath(locale)}#${getTranslations(locale).sections.contact}`;
  const other = OTHER[locale];
  const otherFile = `${site.url}${localePrefix(other)}/llms.txt`;

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    site.disclaimer,
    "",
    `## ${t.whatIsGeo}`,
    "",
    t.whatIsGeoText,
    "",
    ...comparison.rows.map(
      (row) => `- ${row.topic}: SEO – ${row.seo} GEO – ${row.geo}`,
    ),
    "",
    comparison.note,
    "",
    `## ${t.audiences}`,
    "",
    ...audiences.map((audience) => `- ${audience.title}: ${audience.text}`),
    "",
    `## ${t.services}`,
    "",
    ...services.map(
      (service) => `- ${service.title}: ${service.text} ${service.output}`,
    ),
    "",
    `## ${t.process}`,
    "",
    ...processSteps.map(
      (step) => `- ${step.when} – ${step.title}: ${step.text}`,
    ),
    "",
    `## ${t.pricing}`,
    "",
    ...pricing.map(
      (plan) =>
        `- ${plan.name}: ${plan.price} ${plan.period}. ${plan.features.join("; ")}.`,
    ),
    "",
    pricingNote,
    "",
    `## ${t.faq}`,
    "",
    ...faq.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    `## ${t.sources}`,
    "",
    ...sources.map((source) => `- [${source.label}](${source.url})`),
    "",
    `## ${t.contact}`,
    "",
    `- [${t.contactForm}](${contact})`,
    "",
    `## ${t.otherLanguage}`,
    "",
    `- [llms.txt](${otherFile})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
