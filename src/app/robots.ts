import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// AI search engines can only cite pages their crawlers may read, so allow them by name.
const aiCrawlers = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-User",
  "Perplexity-User",
  "GPTBot",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Google-Extended", // Gemini
  "Applebot-Extended",
  "CCBot",
];

const privatePaths = [
  "/k/",
  "/api/",
  "/admin",
  "/embed",
  "/en/k/",
  "/en/embed",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: privatePaths },
      { userAgent: aiCrawlers, allow: "/", disallow: privatePaths },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
