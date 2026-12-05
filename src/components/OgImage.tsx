import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { getTranslations } from "@/content/translations";

export const OG_SIZE = { width: 1200, height: 630 };

export function ogAlt(locale: Locale): string {
  return getTranslations(locale).ogImage.alt;
}

// Prerendered at build time as the Open Graph share image of each language version.
export function renderOgImage(locale: Locale) {
  const t = getTranslations(locale).ogImage;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#ffffff",
        color: "#0e0e0e",
        borderTop: "24px solid #1d3bff",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 30,
          fontWeight: 700,
          color: "#1d3bff",
        }}
      >
        GEO · Generative Engine Optimization
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 84,
          lineHeight: 1.1,
          fontWeight: 800,
        }}
      >
        <div style={{ display: "flex" }}>{t.line1}</div>
        <div style={{ display: "flex" }}>
          {t.line2}
          <span style={{ color: "#1d3bff", marginLeft: 20 }}>{t.brand}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 34,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontWeight: 800 }}>
          <span
            style={{
              background: "#1d3bff",
              color: "#ffffff",
              padding: "2px 10px",
              marginRight: 14,
              fontSize: 26,
            }}
          >
            [1]
          </span>
          {site.name}
        </div>
        <div style={{ display: "flex", opacity: 0.6 }}>
          ChatGPT · Perplexity · Gemini · Seznam Asistent
        </div>
      </div>
    </div>,
    OG_SIZE,
  );
}
