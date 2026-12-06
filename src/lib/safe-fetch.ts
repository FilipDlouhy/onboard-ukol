import { lookup as dnsLookup } from "node:dns";
import { BlockList, isIP, type LookupFunction } from "node:net";
import { Agent, fetch } from "undici";

// The only error whose message we may show to the visitor.
export class SiteCheckError extends Error {}

const TIMEOUT_MS = 8000;
const MAX_REDIRECTS = 3;
const MAX_CHARS = 500_000; // enough to check a page, and caps memory use

// Visitors choose the URL, so it must never reach internal networks (SSRF).
const PRIVATE_RANGES: [network: string, prefix: number][] = [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16], // link-local, includes the cloud metadata endpoint 169.254.169.254
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["224.0.0.0", 3],
];

const blockList = new BlockList();
for (const [network, prefix] of PRIVATE_RANGES)
  blockList.addSubnet(network, prefix, "ipv4");

export function isPrivateAddress(address: string): boolean {
  return isIP(address) !== 4 || blockList.check(address, "ipv4");
}

export function toPublicUrl(input: string): URL {
  const text = input.trim();
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    throw new SiteCheckError(
      "Tohle nevypadá jako adresa webu. Zkuste například firma.cz.",
    );
  }

  // The URL class also turns forms like 2130706433 or 0x7f.1 into an IP, so we catch them here.
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (
    url.port ||
    url.username ||
    url.password ||
    isIP(host) !== 0 ||
    !host.includes(".")
  ) {
    throw new SiteCheckError(
      "Zadejte prosím veřejnou doménu, například firma.cz.",
    );
  }
  return url;
}

export function hostOf(url: URL): string {
  return url.hostname.toLowerCase().replace(/^www\./, "");
}

// Runs at connect time, so the verified address is the one we connect to (no DNS rebinding).
// IPv4 only: IPv6 has special ranges that can wrap a private IPv4 address.
const guardedLookup: LookupFunction = (hostname, options, callback) => {
  dnsLookup(hostname, { ...options, family: 4 }, (error, address, family) => {
    if (error) return callback(error, address, family);
    const addresses =
      typeof address === "string"
        ? [address]
        : address.map((entry) => entry.address);
    if (addresses.some(isPrivateAddress)) {
      return callback(
        new SiteCheckError(`Doména ${hostname} nevede do veřejného internetu.`),
        address,
        family,
      );
    }
    callback(null, address, family);
  });
};

const agent = new Agent({
  connect: { lookup: guardedLookup, timeout: TIMEOUT_MS },
});

export type FetchedPage = {
  status: number;
  text: string;
  contentType: string;
  robotsTag: string;
};

export async function fetchPublicText(start: URL): Promise<FetchedPage> {
  const signal = AbortSignal.timeout(TIMEOUT_MS); // one limit for the whole chain, including redirects
  let url = start;

  // Redirects are followed by hand, so every hop is validated again.
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const response = await fetch(url, {
      dispatcher: agent,
      redirect: "manual",
      signal,
      headers: {
        "User-Agent": "GeoKontrola/1.0 (rychla kontrola webu)",
        Accept: "text/html,text/plain,*/*",
      },
    });

    const location = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && location) {
      await response.body?.cancel();
      url = toPublicUrl(new URL(location, url).href);
      continue;
    }

    return {
      status: response.status,
      text: await readLimited(response.body),
      contentType: response.headers.get("content-type") ?? "",
      robotsTag: response.headers.get("x-robots-tag") ?? "",
    };
  }

  throw new SiteCheckError("Web přesměrovává příliš mnohokrát.");
}

async function readLimited(
  body: AsyncIterable<Uint8Array> | null,
): Promise<string> {
  if (!body) return "";
  const decoder = new TextDecoder();
  let text = "";
  for await (const chunk of body) {
    text += decoder.decode(chunk, { stream: true });
    if (text.length >= MAX_CHARS) break;
  }
  return text;
}
