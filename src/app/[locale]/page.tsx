import { HomePage } from "@/components/pages/HomePage";
import { pageLocale } from "@/lib/page-locale";

export default async function Page() {
  return <HomePage locale={await pageLocale()} />;
}
