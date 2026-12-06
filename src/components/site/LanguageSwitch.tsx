"use client";

import type { MouseEvent } from "react";
import { homePath, samePageIn, type Locale } from "@/lib/i18n";

type Props = { other: Locale; label: string; title: string };

// Links to the other language's home page, which also works without JavaScript. With it,
// the click opens the same page in the other language, e.g. /k/abc ↔ /en/k/abc.
// A plain <a>: switching language reloads the whole page in the other language.
export function LanguageSwitch({ other, label, title }: Props) {
  function openSamePage(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    window.location.assign(samePageIn(other, window.location.pathname));
  }

  return (
    <a
      href={homePath(other)}
      onClick={openSamePage}
      hrefLang={other}
      lang={other}
      title={title}
      className="text-sm font-bold text-ink-soft underline-offset-4 hover:text-accent hover:underline"
    >
      {label}
    </a>
  );
}
