import { getTranslations } from "@/content/translations";
import {
  countGeoChecksFromIp,
  findRecentGeoCheck,
  saveGeoCheck,
} from "@/lib/conversations";
import { hostFromInput, runGeoCheck } from "@/lib/geo-check";
import { hashClientIp, jsonError } from "@/lib/http";
import { requestLocale } from "@/lib/i18n";
import { SiteCheckError } from "@/lib/safe-fetch";
import {
  ABUSE_LIMITS,
  geoCheckSchema,
  validationMessage,
} from "@/lib/validation";

// Four fetches to a foreign site, each capped at 8 s, need a longer time limit.
export const maxDuration = 30;

const CACHE_MINUTES = 10; // reuse a stored result instead of checking the site again

export async function POST(request: Request) {
  const locale = requestLocale(request);
  const t = getTranslations(locale).api;

  const parsed = geoCheckSchema(locale).safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success)
    return jsonError(validationMessage(parsed.error, locale), 400);

  const host = hostFromInput(parsed.data.url);
  if (!host) return jsonError(t.publicDomainRequired, 400);

  const cached = await findRecentGeoCheck(host, CACHE_MINUTES, locale);
  if (cached) return Response.json({ result: cached });

  const ipHash = hashClientIp(request);
  if (
    (await countGeoChecksFromIp(ipHash, 60)) >=
    ABUSE_LIMITS.geoChecksPerIpPerHour
  ) {
    return jsonError(t.tooManyChecks, 429);
  }

  try {
    const result = await runGeoCheck(parsed.data.url, locale);
    await saveGeoCheck(host, ipHash, result);
    return Response.json({ result });
  } catch (error) {
    if (!(error instanceof SiteCheckError)) throw error;
    // Failed attempts are stored too, or the limit could be bypassed with broken addresses.
    await saveGeoCheck(host, ipHash, null);
    // safe-fetch explains the failure in Czech; English visitors get a general message.
    return jsonError(locale === "cs" ? error.message : t.siteUnreachable, 422);
  }
}
