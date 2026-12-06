import { z } from "zod";
import {
  addMessage,
  findRecentGeoCheck,
  listMessages,
  recordOwnerNotification,
  setConversationStatus,
} from "@/lib/conversations";
import type { Conversation, Message } from "@/lib/db/schema";
import { hostFromInput } from "@/lib/geo-check";
import {
  callModel,
  type ModelMessage,
  type ToolCall,
  type ToolDefinition,
  type ToolOutput,
} from "@/lib/llm";
import { ownerQuestionMessage } from "@/lib/owner-messages";
import { sendToOwnerGroup } from "@/lib/whatsapp";
import { buildInstructions } from "./prompt";

const MAX_OWNER_QUESTIONS = 5; // safeguard against too many owner questions per conversation

const GEO_CHECK_MAX_AGE_MINUTES = 24 * 60;

export const askOwnerTool: ToolDefinition = {
  name: "ask_owner",
  description:
    "Pošle otázku majitelům agentury (lidem) a vyžádá si jejich instrukci. Použij, když návštěvník chce něco, co není ve znalostní bázi nebo o čem nemůžeš rozhodnout (slevy, termíny, reference, smluvní podmínky, závazné sliby). Odpověď nepřijde hned.",
  strict: true,
  input_schema: {
    type: "object",
    properties: {
      question: {
        type: "string",
        description:
          "Otázka pro majitele, srozumitelná bez čtení konverzace: kdo se ptá, na co a co už o něm víš.",
      },
    },
    required: ["question"],
    additionalProperties: false,
  },
};

const askOwnerArguments = z.object({
  question: z.string().trim().min(1).max(1500),
});

export type AgentResult = {
  reply: string;
  askedOwner: boolean;
};

type RunOptions = {
  allowAskOwner?: boolean;
};

// No memory between turns: state lives in the database, so an owner reply can start a turn.
export async function runAgent(
  conversation: Conversation,
  options: RunOptions = {},
): Promise<AgentResult> {
  const history = await listMessages(conversation.id);

  const host = conversation.website
    ? hostFromInput(conversation.website)
    : null;
  const geoCheck = host
    ? await findRecentGeoCheck(host, GEO_CHECK_MAX_AGE_MINUTES)
    : undefined;
  const instructions = buildInstructions(conversation, geoCheck);

  // Enforced in code, not the prompt, so the model cannot talk its way around it.
  const questionsAsked = history.filter(
    (message) => message.role === "owner_question",
  ).length;
  const canAskOwner =
    (options.allowAskOwner ?? true) &&
    conversation.status === "ai" &&
    questionsAsked < MAX_OWNER_QUESTIONS;
  const tools = canAskOwner ? [askOwnerTool] : [];

  const messages = toModelMessages(history);
  let turn = await callModel({ instructions, tools, messages });
  let askedOwner = false;

  if (turn.toolCalls.length > 0) {
    const toolOutputs: ToolOutput[] = [];
    for (const call of turn.toolCalls) {
      const output: string = askedOwner
        ? "V tomto kole už byl jeden dotaz odeslán."
        : await askOwner(conversation, history, call);
      askedOwner ||= output === ASK_OWNER_SENT;
      toolOutputs.push({ callId: call.callId, output });
    }
    turn = await callModel({
      instructions,
      tools,
      messages,
      continueFrom: { turn, toolOutputs },
    });
  }

  if (!turn.text) throw new Error("Model nevrátil žádný text odpovědi.");

  await addMessage(conversation.id, "assistant", turn.text);
  return { reply: turn.text, askedOwner };
}

const ASK_OWNER_SENT =
  "Dotaz byl předán kolegům. Napiš návštěvníkovi, že odpověď ověřuješ u kolegů a že ji dostane v této konverzaci. Odpověď na dotaz si nedomýšlej.";

const ASK_OWNER_FAILED =
  "Dotaz se kvůli technické chybě NEPODAŘILO kolegům doručit. Omluv se návštěvníkovi, řekni, že na tuto otázku teď neumíš odpovědět, a požádej ho, ať ji zkusí napsat později znovu. Nic neslibuj.";

async function askOwner(
  conversation: Conversation,
  history: Message[],
  call: ToolCall,
): Promise<string> {
  const parsed = askOwnerArguments.safeParse(call.input);
  if (call.name !== "ask_owner" || !parsed.success) {
    return "Neplatné volání nástroje. Odpověz návštěvníkovi bez něj.";
  }

  const { question } = parsed.data;
  const lastVisitorText =
    history.findLast((message) => message.role === "user")?.content ?? "";

  let waMessageId: string;
  try {
    waMessageId = await sendToOwnerGroup(
      ownerQuestionMessage(conversation, lastVisitorText, question),
    );
  } catch (error) {
    // Tell the model about the failure so it does not promise an answer.
    console.error(
      `[agent] Dotaz na majitele se nepodařilo odeslat (#${conversation.code}):`,
      error,
    );
    return ASK_OWNER_FAILED;
  }

  await addMessage(conversation.id, "owner_question", question);
  await recordOwnerNotification(waMessageId, conversation.id);
  await setConversationStatus(conversation.id, "waiting_owner");
  return ASK_OWNER_SENT;
}

function toModelMessages(history: Message[]): ModelMessage[] {
  const result = history.map((message): ModelMessage => {
    switch (message.role) {
      case "user":
        return { role: "user", content: message.content };
      case "assistant":
        return { role: "assistant", content: message.content };
      case "owner_question":
        return {
          role: "internal",
          content: `[INTERNÍ] Zeptal ses kolegů: ${message.content}`,
        };
      case "owner_reply":
        return {
          role: "internal",
          content: `[INTERNÍ] Kolegové odpověděli: ${message.content}`,
        };
    }
  });

  if (history.at(-1)?.role === "owner_reply") {
    result.push({
      role: "internal",
      content:
        "[INTERNÍ] Napiš teď návštěvníkovi zprávu podle této odpovědi kolegů.",
    });
  }
  return result;
}
