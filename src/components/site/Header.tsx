import Link from "next/link";
import { site } from "@/content/site";
import { homePath, type Locale } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { buttonPrimary, Container } from "./ui";
import { getTranslations } from "@/content/translations";

const OTHER_LOCALE: Record<Locale, Locale> = { cs: "en", en: "cs" };

// The [1] mark mirrors the citation markers used across the site.
export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link
      href={homePath(locale)}
      className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-ink"
      aria-label={`${site.name} – ${getTranslations(locale).header.home}`}
    >
      <span
        aria-hidden
        className="flex size-7 items-center justify-center bg-accent text-sm text-white"
      >
        [1]
      </span>
      {site.name}
    </Link>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).header;
  const other = OTHER_LOCALE[locale];
  const home = homePath(locale);
  const links = t.links.map((link) => ({
    href: `${home}#${link.anchor}`,
    label: link.label,
  }));
  const contactHref = `${home}#${getTranslations(locale).sections.contact}`;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-white">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo locale={locale} />
        <nav
          aria-label={t.nav}
          className="hidden items-center gap-7 text-[15px] font-semibold md:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ink-soft hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 sm:gap-4">
          <LanguageSwitch
            other={other}
            label={t.switchLabel}
            title={t.switchTitle}
          />
          {/* On narrow phones the button would not fit, so it moves into the menu. */}
          <div className="hidden sm:block">
            <Link href={contactHref} className={buttonPrimary}>
              {t.cta}
            </Link>
          </div>
          <MobileMenu
            label={t.menu}
            navLabel={t.nav}
            links={[...links, { href: contactHref, label: t.cta }]}
          />
        </div>
      </Container>
    </header>
  );
}
