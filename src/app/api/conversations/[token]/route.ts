import { getTranslations } from "@/content/translations";
import { requestLocale } from "@/lib/i18n";
import { jsonError, loadConversationView } from "@/lib/http";

// The chat client polls this endpoint to pick up new replies.
export async function GET(
  request: Request,
  context: RouteContext<"/api/conversations/[token]">,
) {
  const { token } = await context.params;

  const conversation = await loadConversationView(token);
  if (!conversation)
    return jsonError(
      getTranslations(requestLocale(request)).api.conversationNotFound,
      404,
    );

  return Response.json({ conversation });
}
