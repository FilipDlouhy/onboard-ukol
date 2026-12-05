"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

type Props = {
  label: string;
  navLabel: string;
  links: { href: string; label: string }[];
};

// Native <details> opens and closes without JavaScript; the script only closes the menu
// after a link is chosen, so it does not cover the section the visitor jumped to.
export function MobileMenu({ label, navLabel, links }: Props) {
  function closeMenu(event: MouseEvent<HTMLElement>) {
    event.currentTarget.closest("details")?.removeAttribute("open");
  }

  return (
    <details className="group relative md:hidden">
      <summary
        aria-label={label}
        className="flex size-10 cursor-pointer list-none items-center justify-center border-2 border-ink text-lg font-bold leading-none hover:bg-ink hover:text-white [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden className="group-open:hidden">
          ☰
        </span>
        <span aria-hidden className="hidden group-open:inline">
          ✕
        </span>
      </summary>
      <nav
        aria-label={navLabel}
        onClick={closeMenu}
        className="absolute right-0 top-full mt-3 flex w-60 flex-col border-2 border-ink bg-white py-2 text-[15px] font-semibold"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-3 text-ink-soft hover:bg-surface hover:text-accent"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
