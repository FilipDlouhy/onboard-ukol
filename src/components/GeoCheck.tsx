"use client";

import { useState, type FormEvent } from "react";
import { buttonDark, buttonOutline } from "@/components/site/ui";
import { runGeoCheck } from "@/lib/api-client";
import type { Locale } from "@/lib/i18n";
import { LIMITS, type GeoCheckResult, type GeoCheckStatus } from "@/lib/types";
import { getTranslations } from "@/content/translations";

// The contact form listens for this event to fill in the checked website.
export const GEO_CHECK_EVENT = "geo-check-done";

const MARKS: Record<GeoCheckStatus, { symbol: string; className: string }> = {
  ok: { symbol: "✓", className: "bg-accent text-white" },
  warn: { symbol: "!", className: "border-2 border-ink bg-white text-ink" },
  fail: { symbol: "×", className: "bg-danger text-white" },
  info: { symbol: "i", className: "bg-surface text-muted" },
};

export function GeoCheck({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).geoCheck;
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<GeoCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const fresh = await runGeoCheck(locale, url);
      setResult(fresh);
      window.dispatchEvent(
        new CustomEvent(GEO_CHECK_EVENT, { detail: fresh.host }),
      );
    } catch (cause) {
      setResult(null);
      setError(cause instanceof Error ? cause.message : t.failed);
    } finally {
      setBusy(false);
    }
  }

  // Info items are informational only and are left out of the score.
  const scored = result?.items.filter((item) => item.status !== "info") ?? [];
  const passed = scored.filter((item) => item.status === "ok").length;

  return (
    <div className="border-2 border-ink bg-white p-5 sm:p-7">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">{t.address}</span>
          <input
            required
            name="url"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            maxLength={LIMITS.websiteMax}
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder={t.placeholder}
            className="w-full border-2 border-line bg-white px-3.5 py-3 text-base text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className={`shrink-0 ${buttonDark}`}
        >
          {busy ? t.checking : t.check}
        </button>
      </form>

      <div aria-live="polite">
        {error && (
          <p
            role="alert"
            className="mt-4 border-l-4 border-danger bg-danger/10 px-3.5 py-2.5 text-sm"
          >
            {error}
          </p>
        )}

        {result && (
          <>
            <p className="mt-6 text-2xl font-extrabold leading-tight tracking-tight">
              {t.score(result.host, passed, scored.length)}
            </p>

            <ul className="mt-4 divide-y divide-line border-y-2 border-ink">
              {result.items.map((item) => {
                const mark = MARKS[item.status];
                const markName = t.marks[item.status];
                return (
                  <li key={item.id} className="flex gap-3.5 py-3.5">
                    <span
                      title={markName}
                      className={`mt-0.5 flex size-6 shrink-0 items-center justify-center text-xs font-bold ${mark.className}`}
                    >
                      <span aria-hidden>{mark.symbol}</span>
                      <span className="sr-only">{markName}:</span>
                    </span>
                    <div>
                      <p className="text-[15px] font-bold">{item.label}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-relaxed text-muted">
                {t.prefilled}
              </p>
              <a
                href={`#${getTranslations(locale).sections.contact}`}
                className={`shrink-0 ${buttonOutline}`}
              >
                {t.discuss}
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
