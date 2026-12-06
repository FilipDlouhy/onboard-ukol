import {
  fetchPublicText,
  hostOf,
  SiteCheckError,
  toPublicUrl,
  type FetchedPage,
} from "./safe-fetch";
import type { Locale } from "./i18n";
import type { GeoCheckItem, GeoCheckResult } from "./types";
import { getTranslations } from "@/content/translations";

// Googlebot and Bingbot feed AI answers; blocking only training bots does not stop citations.
// "user" bots open a page only when a person asks the AI to, e.g. pastes a link into the chat.
// Names follow the vendors' crawler docs and the ai.robots.txt list.
export const AI_BOTS = [
  { token: "OAI-SearchBot", purpose: "answers" },
  { token: "PerplexityBot", purpose: "answers" },
  { token: "Claude-SearchBot", purpose: "answers" },
  { token: "Googlebot", purpose: "answers" },
  { token: "Bingbot", purpose: "answers" },
  { token: "SeznamBot", purpose: "answers" },
  { token: "ChatGPT-User", purpose: "user" },
  { token: "Claude-User", purpose: "user" },
  { token: "Perplexity-User", purpose: "user" },
  { token: "GPTBot", purpose: "training" },
  { token: "ClaudeBot", purpose: "training" },
  { token: "Google-Extended", purpose: "training" },
  { token: "Applebot-Extended", purpose: "training" },
] as const;

type RobotsRule = { allow: boolean; path: string };

export function parseRobots(text: string): Map<string, RobotsRule[]> {
  const groups = new Map<string, RobotsRule[]>();
  let agents: string[] = [];
  let readingAgents = false;

  for (const line of text.split(/\r?\n/)) {
    const match = line
      .replace(/#.*/, "")
      .match(/^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i);
    if (!match) continue;
    const field = match[1].toLowerCase();
    const value = match[2];

    if (field === "user-agent") {
      // Consecutive User-agent lines form one group that shares the rules below them.
      if (!readingAgents) agents = [];
      readingAgents = true;
      agents.push(value.toLowerCase());
      if (!groups.has(value.toLowerCase())) groups.set(value.toLowerCase(), []);
    } else if (field === "allow" || field === "disallow") {
      readingAgents = false;
      for (const agent of agents)
        groups.get(agent)!.push({ allow: field === "allow", path: value });
    }
  }
  return groups;
}

const WHOLE_SITE = ["/", "/*", "*"];

// Simplified RFC 9309: only whole-site bans matter, so per-path rules are ignored.
export function isBlocked(
  groups: Map<string, RobotsRule[]>,
  token: string,
): boolean {
  const rules = groups.get(token.toLowerCase()) ?? groups.get("*") ?? [];
  const wholeSite = rules.filter((rule) => WHOLE_SITE.includes(rule.path));
  return (
    wholeSite.some((rule) => !rule.allow) &&
    !wholeSite.some((rule) => rule.allow)
  );
}

function metaContent(html: string, name: string): string {
  for (const [tag] of html.matchAll(/<meta\b[^<>]*>/gi)) {
    if (!new RegExp(`name\\s*=\\s*["']?${name}["'\\s/>]`, "i").test(tag))
      continue;
    const content = tag.match(/content\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    return (content?.[1] ?? content?.[2] ?? "").trim();
  }
  return "";
}

// Google shows a page in AI answers only as far as its snippet rules allow, so "nosnippet"
// (or max-snippet:0) keeps it out of them even when it is indexed.
function forbidsSnippets(directives: string): boolean {
  return /nosnippet|max-snippet\s*:\s*0\b/i.test(directives);
}

function visibleText(html: string): string {
  return html
    .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^<>]*>/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collectTypes(node: unknown, types: Set<string>) {
  if (Array.isArray(node)) {
    for (const item of node) collectTypes(item, types);
  } else if (typeof node === "object" && node !== null) {
    const record = node as Record<string, unknown>;
    for (const type of [record["@type"]].flat()) {
      if (typeof type === "string") types.add(type);
    }
    collectTypes(record["@graph"], types);
  }
}

// Some patterns below scan ahead for a closing tag, so a hostile page full of unclosed tags
// could make them slow. Real pages put what we look for near the top, so the rest is cut off.
const MAX_ANALYZED_CHARS = 100_000;

export function analyzeHtml(fullHtml: string) {
  const html = fullHtml.slice(0, MAX_ANALYZED_CHARS);
  const types = new Set<string>();
  let brokenSchema = false;
  const blocks = html.matchAll(
    /<script\b[^<>]*type\s*=\s*["']?application\/ld\+json["']?[^<>]*>([\s\S]*?)<\/script>/gi,
  );
  for (const [, json] of blocks) {
    try {
      collectTypes(JSON.parse(json), types);
    } catch {
      brokenSchema = true;
    }
  }

  const robotsMeta = metaContent(html, "robots");
  return {
    hasTitle: /<title[^<>]*>\s*[^<\s]/i.test(html),
    hasDescription: metaContent(html, "description") !== "",
    noindex: /noindex/i.test(robotsMeta),
    noSnippet: forbidsSnippets(robotsMeta),
    h1Count: [...html.matchAll(/<h1\b/gi)].length,
    hasLang: /<html\b[^<>]*\slang\s*=\s*["']?[a-z]/i.test(html),
    hasCanonical: /<link\b[^<>]*rel\s*=\s*["']?canonical\b/i.test(html),
    // Type names come from a foreign site, so only schema.org-like names reach the result.
    schemaTypes: [...types]
      .filter((type) => /^[A-Za-z]{2,40}$/.test(type))
      .slice(0, 8),
    brokenSchema,
    textLength: visibleText(html).length,
  };
}

export type CheckedPages = {
  home: FetchedPage;
  robots: FetchedPage | null;
  sitemap: FetchedPage | null;
  llms: FetchedPage | null;
};

const TEXT_FAIL = 250; // visible chars without JavaScript; below this bots see an empty page
const TEXT_WARN = 1000;

// Every visitor-facing text of the check, in both languages. Functions take the dynamic parts.
export function buildItems(
  { home, robots, sitemap, llms }: CheckedPages,
  locale: Locale = "cs",
): GeoCheckItem[] {
  const t = getTranslations(locale).geoCheckItems;
  const html = analyzeHtml(home.text);
  return [
    botsItem(robots, locale),
    {
      id: "indexing",
      label: t.indexingLabel,
      ...(html.noindex || /noindex/i.test(home.robotsTag)
        ? { status: "fail", detail: t.indexingFail }
        : html.noSnippet || forbidsSnippets(home.robotsTag)
          ? { status: "warn", detail: t.indexingNoSnippet }
          : { status: "ok", detail: t.indexingOk }),
    },
    {
      id: "text",
      label: t.textLabel,
      ...(html.textLength < TEXT_FAIL
        ? { status: "fail", detail: t.textFail }
        : html.textLength < TEXT_WARN
          ? { status: "warn", detail: t.textWarn }
          : { status: "ok", detail: t.textOk }),
    },
    {
      id: "schema",
      label: t.schemaLabel,
      ...(html.schemaTypes.length > 0
        ? { status: "ok", detail: t.schemaOk(html.schemaTypes) }
        : html.brokenSchema
          ? { status: "warn", detail: t.schemaBroken }
          : { status: "warn", detail: t.schemaMissing }),
    },
    {
      id: "meta",
      label: t.metaLabel,
      ...(html.hasTitle && html.hasDescription
        ? { status: "ok", detail: t.metaOk }
        : { status: "warn", detail: t.metaMissing(html.hasTitle) }),
    },
    structureItem(html, locale),
    {
      id: "sitemap",
      label: t.sitemapLabel,
      ...(hasSitemap(robots, sitemap)
        ? { status: "ok", detail: t.sitemapOk }
        : { status: "warn", detail: t.sitemapMissing }),
    },
    {
      id: "llms",
      label: t.llmsLabel,
      status: "info",
      detail: isTextFile(llms) ? t.llmsPresent : t.llmsMissing,
    },
  ] satisfies GeoCheckItem[];
}

function structureItem(
  html: ReturnType<typeof analyzeHtml>,
  locale: Locale,
): GeoCheckItem {
  const t = getTranslations(locale).geoCheckItems;
  const problems = [
    html.h1Count === 0 && t.structureNoH1,
    html.h1Count > 1 && t.structureManyH1(html.h1Count),
    !html.hasLang && t.structureNoLang,
    !html.hasCanonical && t.structureNoCanonical,
  ].filter((problem) => typeof problem === "string");
  return {
    id: "structure",
    label: t.structureLabel,
    ...(problems.length === 0
      ? { status: "ok", detail: t.structureOk }
      : { status: "warn", detail: problems.join(" ") }),
  };
}

function botsItem(robots: FetchedPage | null, locale: Locale): GeoCheckItem {
  const t = getTranslations(locale).geoCheckItems;
  const base = { id: "bots", label: t.botsLabel };
  if (!robots || robots.status >= 500)
    return { ...base, status: "warn", detail: t.botsUnknown };

  // A missing robots.txt means bots may crawl everything.
  const groups = parseRobots(robots.status === 200 ? robots.text : "");
  const blocked = AI_BOTS.filter((bot) => isBlocked(groups, bot.token));
  const tokens = (purpose: string) =>
    blocked.filter((bot) => bot.purpose === purpose).map((bot) => bot.token);
  const answers = tokens("answers");
  const userBots = tokens("user");

  if (answers.length > 0)
    return { ...base, status: "fail", detail: t.botsBlocked(answers) };
  if (userBots.length > 0)
    return { ...base, status: "warn", detail: t.botsUserBlocked(userBots) };
  if (blocked.length > 0) {
    return {
      ...base,
      status: "ok",
      detail: t.botsTrainingOnly(blocked.map((bot) => bot.token)),
    };
  }
  return { ...base, status: "ok", detail: t.botsOk };
}

function hasSitemap(
  robots: FetchedPage | null,
  sitemap: FetchedPage | null,
): boolean {
  const listedInRobots =
    robots?.status === 200 && /^\s*sitemap\s*:/im.test(robots.text);
  const fileExists =
    sitemap?.status === 200 && /<(urlset|sitemapindex)\b/i.test(sitemap.text);
  return Boolean(listedInRobots || fileExists);
}

// Some sites serve an HTML "not found" page in place of a missing file.
function isTextFile(page: FetchedPage | null): boolean {
  return (
    page?.status === 200 &&
    !page.contentType.includes("html") &&
    page.text.trim() !== ""
  );
}

export function hostFromInput(input: string): string | null {
  try {
    return hostOf(toPublicUrl(input));
  } catch {
    return null;
  }
}

export async function runGeoCheck(
  input: string,
  locale: Locale = "cs",
): Promise<GeoCheckResult> {
  const site = toPublicUrl(input);

  const optional = (path: string) =>
    fetchPublicText(new URL(path, site.origin)).catch(() => null);
  const [home, robots, sitemap, llms] = await Promise.all([
    fetchPublicText(new URL("/", site.origin)).catch((error: Error) => {
      // The real reason (blocked address, timeout) is usually in error.cause.
      const reason =
        error.cause instanceof Error ? error.cause.message : error.message;
      console.warn(
        `[geo-check] ${site.hostname} se nepodařilo načíst: ${reason}`,
      );
      return null;
    }),
    optional("/robots.txt"),
    optional("/sitemap.xml"),
    optional("/llms.txt"),
  ]);

  if (!home || home.status >= 400) {
    throw new SiteCheckError(getTranslations(locale).geoCheckItems.unreachable);
  }

  return {
    host: hostOf(site),
    checkedAt: new Date().toISOString(),
    locale,
    items: buildItems({ home, robots, sitemap, llms }, locale),
  };
}
