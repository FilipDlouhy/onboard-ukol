import { Audiences } from "@/components/site/Audiences";
import { Contact } from "@/components/site/Contact";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { GeoCheckSection } from "@/components/site/GeoCheckSection";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Pricing } from "@/components/site/Pricing";
import { Process } from "@/components/site/Process";
import { Services } from "@/components/site/Services";
import { Stats } from "@/components/site/Stats";
import { WhatIsGeo } from "@/components/site/WhatIsGeo";
import { StructuredData } from "@/components/StructuredData";
import type { Locale } from "@/lib/i18n";
import { getTranslations } from "@/content/translations";

// The same page for both languages; every section picks its texts by `locale`.
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <a
        href={`#${getTranslations(locale).sections.content}`}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        {getTranslations(locale).skipLink}
      </a>
      <Header locale={locale} />
      <main id={getTranslations(locale).sections.content}>
        <Hero locale={locale} />
        <WhatIsGeo locale={locale} />
        <Stats locale={locale} />
        <Audiences locale={locale} />
        <Services locale={locale} />
        <GeoCheckSection locale={locale} />
        <Process locale={locale} />
        <Pricing locale={locale} />
        <Faq locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <StructuredData locale={locale} />
    </>
  );
}
