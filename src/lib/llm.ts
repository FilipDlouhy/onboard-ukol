import Anthropic from "@anthropic-ai/sdk";
import { env } from "./env";

export type ModelMessage = {
  // internal = note for the model that the visitor never sees (questions to the team and replies).
  role: "user" | "assistant" | "internal";
  content: string;
};

export type ToolDefinition = Anthropic.Tool;

export type ToolCall = { callId: string; name: string; input: unknown };

export type ToolOutput = { callId: string; output: string };

export type ModelTurn = {
  text: string;
  toolCalls: ToolCall[];
  // The API keeps no state, so the follow-up call sends this reply back with the tool results.
  content: Anthropic.ContentBlock[];
};

type CallParams = {
  instructions: string;
  tools: ToolDefinition[];
  messages: ModelMessage[];
  continueFrom?: { turn: ModelTurn; toolOutputs: ToolOutput[] };
};

let client: Anthropic | undefined;

export async function callModel(params: CallParams): Promise<ModelTurn> {
  client ??= new Anthropic({
    apiKey: env().ANTHROPIC_API_KEY,
    // The SDK would wait up to 10 minutes, but a route may run 60 s and a turn can need two
    // calls. Failing earlier lets the caller tell the visitor and hand over to the team.
    timeout: 12_000,
    maxRetries: 1,
  });

  const messages = toApiMessages(params.messages);
  if (params.continueFrom) {
    messages.push({
      role: "assistant",
      content: params.continueFrom.turn.content,
    });
    messages.push({
      role: "user",
      content: params.continueFrom.toolOutputs.map((result) => ({
        type: "tool_result" as const,
        tool_use_id: result.callId,
        content: result.output,
      })),
    });
  }

  const response = await client.messages.create({
    model: env().ANTHROPIC_MODEL,
    system: params.instructions,
    messages,
    ...(params.tools.length > 0 && {
      tools: params.tools,
      // After tool results we only want the visitor text, so no further tool calls.
      tool_choice: params.continueFrom
        ? { type: "none" as const }
        : { type: "auto" as const, disable_parallel_tool_use: true },
    }),
    // A chat reply needs little reasoning; low effort keeps it fast and cheap.
    output_config: { effort: "low" },
    // Cost guard: replies are a few sentences, thinking counts toward it, so this leaves headroom.
    max_tokens: 1500,
  });

  // A cut-off or refused reply must not reach the visitor as if it were complete.
  if (
    response.stop_reason === "max_tokens" ||
    response.stop_reason === "refusal"
  )
    throw new Error(`Model stopped early: ${response.stop_reason}`);

  const text = response.content
    .flatMap((block) => (block.type === "text" ? [block.text] : []))
    .join("")
    .trim();
  const toolCalls = response.content.flatMap((block) =>
    block.type === "tool_use"
      ? [{ callId: block.id, name: block.name, input: block.input }]
      : [],
  );

  return { text, toolCalls, content: response.content };
}

const NO_NEW_VISITOR_MESSAGE = "(Návštěvník nic nového nenapsal.)";

// Claude accepts a system message only right after a user message, so internal notes wait for
// that slot and a placeholder user turn opens one when an assistant reply came before them.
export function toApiMessages(
  messages: ModelMessage[],
): Anthropic.MessageParam[] {
  const result: Anthropic.MessageParam[] = [];
  let notes: string[] = [];

  const flushNotes = () => {
    if (notes.length === 0) return;
    if (result.at(-1)?.role !== "user")
      result.push({ role: "user", content: NO_NEW_VISITOR_MESSAGE });
    result.push({ role: "system", content: notes.join("\n\n") });
    notes = [];
  };

  for (const message of messages) {
    if (message.role === "internal") {
      notes.push(message.content);
    } else if (message.role === "user") {
      result.push({ role: "user", content: message.content });
    } else {
      flushNotes();
      result.push({ role: "assistant", content: message.content });
    }
  }
  flushNotes();
  return result;
}
