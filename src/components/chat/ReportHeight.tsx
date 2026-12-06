"use client";

import { useEffect, useRef, type ReactNode } from "react";

export const EMBED_HEIGHT_MESSAGE = "citovano-embed-height"; // must match public/embed.js

export function ReportHeight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.parent === window) return;

    const observer = new ResizeObserver(() => {
      // Only a number is sent, nothing sensitive, so any parent origin ("*") may read it.
      window.parent.postMessage(
        { type: EMBED_HEIGHT_MESSAGE, height: element.offsetHeight },
        "*",
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // flow-root keeps child margins inside this box, so offsetHeight includes them.
  return (
    <div ref={ref} className="flow-root">
      {children}
    </div>
  );
}
