import { getContent } from "@/content";
import { getTranslations } from "@/content/translations";
import { homePath, type Locale } from "@/lib/i18n";

// Generated from the same content as the page, so the two cannot diverge.
export function StructuredData({ locale }: { locale: Locale }) {
  const { site, pricing, services, faq } = getContent(locale);
  const copy = getTranslations(locale).structuredData;
  const pageUrl = `${site.url}${homePath(locale) === "/" ? "" : homePath(locale)}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#web`,
        name: site.name,
        url: site.url,
        inLanguage: ["cs", "en"],
        publisher: { "@id": `${site.url}/#organizace` },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#stranka`,
        url: pageUrl,
        name: `${site.name} – ${getTranslations(locale).metaTitle}`,
        inLanguage: locale,
        isPartOf: { "@id": `${site.url}/#web` },
        about: { "@id": `${site.url}/#organizace` },
        // Answers are only as fresh as the page; dates tell machines how current it is.
        dateModified: site.updatedAt,
      },
      {
        "@type": "Organization",
        "@id": `${site.url}/#organizace`,
        name: site.name,
        url: site.url,
        description: site.description,
      },
      {
        "@type": "Service",
        name: "GEO – Generative Engine Optimization",
        serviceType: copy.serviceType,
        provider: { "@id": `${site.url}/#organizace` },
        areaServed: ["CZ", "SK"],
        description: site.description,
        url: pageUrl,
        inLanguage: locale,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: copy.catalog,
          itemListElement: pricing.map((plan) => ({
            "@type": "Offer",
            name: plan.name,
            description: `${plan.description} ${plan.price} ${plan.period}.`,
          })),
        },
      },
      {
        "@type": "ItemList",
        name: copy.list,
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.title,
          description: service.text,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: locale,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  // Escape "<" so content cannot close the <script> tag early.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
