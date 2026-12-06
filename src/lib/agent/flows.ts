import {
  addMessage,
  findConversationById,
  recordOwnerNotification,
  setConversationStatus,
} from "@/lib/conversations";
import type { Conversation } from "@/lib/db/schema";
import { sendNewReplyEmail } from "@/lib/email";
import {
  agentFailedMessage,
  followUpMessage,
  instructionDeliveredMessage,
  instructionFailedMessage,
  newConversationMessage,
} from "@/lib/owner-messages";
import { sendToOwnerGroup } from "@/lib/whatsapp";
import { runAgent, type AgentResult } from "./agent";
import { getTranslations } from "@/content/translations";

export type VisitorTurn = AgentResult & { visitorText: string; isNew: boolean };

// If the agent fails, humans take over, so a visitor message is never lost silently.
export async function handleVisitorMessage(
  conversation: Conversation,
  visitorText: string,
  isNew: boolean,
): Promise<VisitorTurn> {
  await addMessage(conversation.id, "user", visitorText);

  try {
    const result = await runAgent(conversation);
    return { ...result, visitorText, isNew };
  } catch (error) {
    console.error(
      `[agent] Selhání při odpovědi návštěvníkovi (#${conversation.code}):`,
      error,
    );
    await escalateToOwners(conversation, visitorText);
    return {
      reply: getTranslations(conversation.locale).agentFailedReply,
      askedOwner: true,
      visitorText,
      isNew,
    };
  }
}

async function escalateToOwners(
  conversation: Conversation,
  visitorText: string,
) {
  await addMessage(
    conversation.id,
    "assistant",
    getTranslations(conversation.locale).agentFailedReply,
  );
  await setConversationStatus(conversation.id, "waiting_owner");
  await postToOwners(
    conversation,
    agentFailedMessage(conversation, visitorText),
  );
}

export async function announceVisitorTurn(
  conversation: Conversation,
  turn: VisitorTurn,
) {
  // The owner question already carries everything, so no second message.
  if (turn.askedOwner) return;

  const text = turn.isNew
    ? newConversationMessage(conversation, turn.visitorText, turn.reply)
    : followUpMessage(conversation, turn.visitorText, turn.reply);
  await postToOwners(conversation, text);
}

export async function handleOwnerInstruction(
  conversationId: string,
  instruction: string,
) {
  const conversation = await findConversationById(conversationId);
  if (!conversation)
    throw new Error(`Konverzace ${conversationId} neexistuje.`);

  await addMessage(conversation.id, "owner_reply", instruction);
  await setConversationStatus(conversation.id, "ai");

  let reply: string;
  try {
    ({ reply } = await runAgent(
      { ...conversation, status: "ai" },
      { allowAskOwner: false },
    ));
  } catch (error) {
    console.error(
      `[agent] Zpracování instrukce majitele selhalo (#${conversation.code}):`,
      error,
    );
    await postToOwners(conversation, instructionFailedMessage(conversation));
    return;
  }

  // The reply is already saved; a failed confirmation must not look like an undelivered reply.
  await postToOwners(
    conversation,
    instructionDeliveredMessage(conversation, reply),
  );
  try {
    await sendNewReplyEmail(conversation, reply);
  } catch (error) {
    console.error(
      `[email] Upozornění na odpověď se nepodařilo odeslat (#${conversation.code}):`,
      error,
    );
  }
}

// Errors are only logged: a failed notification must not fail a request whose main work is done.
async function postToOwners(conversation: Conversation, text: string) {
  try {
    const waMessageId = await sendToOwnerGroup(text);
    await recordOwnerNotification(waMessageId, conversation.id);
  } catch (error) {
    console.error(
      `[whatsapp] Zprávu do skupiny se nepodařilo odeslat (#${conversation.code}):`,
      error,
    );
  }
}
