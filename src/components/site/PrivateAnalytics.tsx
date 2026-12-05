"use client";

import { Analytics } from "@vercel/analytics/next";

// Cookieless analytics (Vercel Web Analytics). Conversation links work like passwords,
// so the token is replaced before a page view leaves the browser.
export function PrivateAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => ({
        ...event,
        url: event.url.replace(/\/k\/[^/?#]+/, "/k/[token]"),
      })}
    />
  );
}
