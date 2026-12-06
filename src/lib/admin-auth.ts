import { createHash, timingSafeEqual } from "node:crypto";
import { env } from "./env";

// The browser shows its own login dialog. The password rides on every request, so use HTTPS.
export const ADMIN_AUTH_CHALLENGE =
  'Basic realm="Citovano - tym", charset="UTF-8"';

export function isAdminAuthorized(authorization: string | null): boolean {
  // Fails closed: without ADMIN_PASSWORD nobody gets in.
  const password = env().ADMIN_PASSWORD;
  if (!password || !authorization?.startsWith("Basic ")) return false;

  const decoded = Buffer.from(
    authorization.slice("Basic ".length),
    "base64",
  ).toString("utf8");
  const separator = decoded.indexOf(":");
  if (separator === -1) return false;

  return sameText(decoded.slice(separator + 1), password);
}

// Hashing equalizes the lengths, which timingSafeEqual requires for a constant-time compare.
function sameText(a: string, b: string): boolean {
  const hash = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(hash(a), hash(b));
}
