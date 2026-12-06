import { isLocale } from "@/lib/i18n";
import { llmsTxt } from "@/lib/llms-txt";

// /en/llms.txt (and /cs/llms.txt, the same as /llms.txt).
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/llms.txt">,
) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });
  return llmsTxt(locale);
}
