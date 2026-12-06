import { EmbedPage, embedMetadata } from "@/components/pages/EmbedPage";
import { pageLocale } from "@/lib/page-locale";

export async function generateMetadata() {
  return embedMetadata(await pageLocale());
}

export default async function Page() {
  return <EmbedPage locale={await pageLocale()} />;
}
