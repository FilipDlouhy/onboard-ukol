import { OG_SIZE, ogAlt, renderOgImage } from "@/components/OgImage";
import { isLocale, type Locale } from "@/lib/i18n";

// One share image per language; the id is the locale, so alt text can be translated.
export function generateImageMetadata({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "cs";
  return [
    { id: locale, alt: ogAlt(locale), size: OG_SIZE, contentType: "image/png" },
  ];
}

export default async function Image({ id }: { id: Promise<string> }) {
  const locale = await id;
  return renderOgImage(isLocale(locale) ? locale : "cs");
}
