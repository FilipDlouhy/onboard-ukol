import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/site/Header";
import { Container } from "@/components/site/ui";
import { pageLocale } from "@/lib/page-locale";

// The password is enforced in src/proxy.ts; set it via ADMIN_PASSWORD (see .env.example).
export const metadata: Metadata = {
  title: "Přehled konverzací",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: LayoutProps<"/[locale]/admin">) {
  // The overview is for the team and exists only in Czech (at /admin).
  if ((await pageLocale()) !== "cs") notFound();

  return (
    <>
      <header className="border-b-2 border-ink bg-white">
        <Container className="flex h-16 items-center justify-between gap-6">
          <Logo locale="cs" />
          <Link
            href="/admin"
            className="text-[15px] font-bold hover:text-accent"
          >
            Přehled konverzací
          </Link>
        </Container>
      </header>
      <main className="py-10 sm:py-14">
        <Container>{children}</Container>
      </main>
    </>
  );
}
