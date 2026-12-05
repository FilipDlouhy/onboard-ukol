import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getTranslations } from "@/content/translations";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

// Plain class strings, so client components can use them too, on both <a> and <button>.
const buttonBase =
  "inline-flex items-center justify-center gap-2 px-5 py-3 text-[15px] font-bold transition-colors disabled:opacity-50";

export const buttonPrimary = `${buttonBase} bg-accent text-white hover:bg-ink`;
export const buttonDark = `${buttonBase} bg-ink text-white hover:bg-accent`;
export const buttonOutline = `${buttonBase} border-2 border-ink text-ink hover:bg-ink hover:text-white`;

type CiteProps = { id: number; onDark?: boolean; locale?: Locale };

export function Cite({ id, onDark = false, locale = "cs" }: CiteProps) {
  return (
    <sup className="ml-0.5 text-[0.7em] font-bold">
      <a
        href={`#${getTranslations(locale).sections.source}-${id}`}
        aria-label={`${getTranslations(locale).cite.source} ${id}`}
        className={
          onDark ? "text-white underline" : "text-accent hover:underline"
        }
      >
        [{id}]
      </a>
    </sup>
  );
}

// Renders a translation with **bold** parts and [n] source citations (see translations.ts).
export function RichText({
  text,
  locale,
  onDark = false,
}: {
  text: string;
  locale: Locale;
  onDark?: boolean;
}) {
  return text.split(/(\*\*[^*]+\*\*|\[\d+\])/).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong key={index} className="text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const source = part.match(/^\[(\d+)\]$/);
    if (source) {
      return (
        <Cite
          key={index}
          id={Number(source[1])}
          onDark={onDark}
          locale={locale}
        />
      );
    }
    return part;
  });
}

type HeadingProps = {
  number: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  onDark?: boolean;
};

export function SectionHeading({
  number,
  eyebrow,
  title,
  lead,
  onDark = false,
}: HeadingProps) {
  return (
    <div className="max-w-3xl">
      <p
        className={`mb-5 flex items-center gap-3 text-sm font-bold ${onDark ? "text-white" : "text-accent"}`}
      >
        <span>{number}</span>
        <span
          aria-hidden
          className={`h-0.5 w-8 ${onDark ? "bg-white" : "bg-accent"}`}
        />
        <span>{eyebrow}</span>
      </p>
      <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-5 max-w-2xl text-lg leading-relaxed ${onDark ? "text-white/80" : "text-ink-soft"}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
