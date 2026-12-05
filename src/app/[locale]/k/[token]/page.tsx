import {
  ConversationPage,
  conversationMetadata,
} from "@/components/pages/ConversationPage";
import { pageLocale } from "@/lib/page-locale";

export async function generateMetadata() {
  return conversationMetadata(await pageLocale());
}

// The token is read later, inside <Suspense> in ConversationPage.
export default async function Page({
  params,
}: PageProps<"/[locale]/k/[token]">) {
  return <ConversationPage locale={await pageLocale()} params={params} />;
}
