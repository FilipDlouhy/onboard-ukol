import type { Metadata } from "next";
import Link from "next/link";
import { archivo } from "@/components/site/RootDocument";
import { Logo } from "@/components/site/Header";
import { buttonOutline, buttonPrimary, Container } from "@/components/site/ui";
import { getTranslations } from "@/content/translations";
import "./globals.css";

const cs = getTranslations("cs").notFoundPage;
const en = getTranslations("en").notFoundPage;

export const metadata: Metadata = {
  title: `${cs.title} · ${en.title}`,
  robots: { index: false },
};

// Any address the app does not know ends here, Czech or English (see experimental.globalNotFound
// in next.config.ts). It sits outside app/[locale], so it cannot tell the language and speaks both.
export default function GlobalNotFound() {
  return (
    <html lang="cs" className={`${archivo.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        <header className="border-b-2 border-ink bg-white">
          <Container className="flex h-16 items-center">
            <Logo locale="cs" />
          </Container>
        </header>
        <main className="py-20 sm:py-28">
          <Container>
            <p className="mb-5 text-sm font-bold text-accent">{cs.eyebrow}</p>
            <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {cs.heading}
            </h1>
            <p className="mb-10 text-[17px] text-ink-soft">{cs.text}</p>
            <Link href="/" className={buttonPrimary}>
              {cs.home}
            </Link>

            <div lang="en" className="mt-16 border-t-2 border-ink pt-8">
              <h2 className="mb-3 text-2xl font-extrabold tracking-tight">
                {en.heading}
              </h2>
              <p className="mb-6 text-[17px] text-ink-soft">{en.text}</p>
              <Link href="/en" className={buttonOutline}>
                {en.home}
              </Link>
            </div>
          </Container>
        </main>
      </body>
    </html>
  );
}
