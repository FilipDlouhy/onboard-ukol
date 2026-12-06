import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { env } from "./env";

// Green API, since the official WhatsApp Business API allows groups only for verified businesses.
export async function sendToOwnerGroup(message: string): Promise<string> {
  const {
    GREEN_API_URL,
    GREEN_API_INSTANCE_ID,
    GREEN_API_TOKEN,
    WHATSAPP_GROUP_ID,
  } = env();
  const url = `${GREEN_API_URL}/waInstance${GREEN_API_INSTANCE_ID}/sendMessage/${GREEN_API_TOKEN}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chatId: WHATSAPP_GROUP_ID,
      message,
      linkPreview: false,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    // The URL contains the token, so it never goes into the error or the logs.
    throw new Error(
      `Green API vrátilo ${response.status}: ${(await response.text()).slice(0, 300)}`,
    );
  }

  const body = (await response.json()) as { idMessage?: string };
  if (!body.idMessage) throw new Error("Green API nevrátilo idMessage.");
  return body.idMessage;
}

export function isWebhookAuthorized(
  authorizationHeader: string | null,
): boolean {
  const expected = Buffer.from(`Bearer ${env().WHATSAPP_WEBHOOK_TOKEN}`);
  const received = Buffer.from(authorizationHeader ?? "");
  // Constant-time compare so the token can't be guessed by timing the responses.
  return (
    expected.length === received.length && timingSafeEqual(expected, received)
  );
}

export type GroupMessage = {
  id: string;
  chatId: string;
  senderName: string;
  text: string;
  quotedMessageId: string | null;
};

const quoted = z.object({ stanzaId: z.string() }).optional();

const webhookSchema = z.object({
  // Outgoing means the account owner typed on their phone; the bot's own API messages are excluded.
  typeWebhook: z.enum(["incomingMessageReceived", "outgoingMessageReceived"]),
  idMessage: z.string(),
  senderData: z.object({
    chatId: z.string(),
    senderName: z.string().optional(),
    senderContactName: z.string().optional(),
  }),
  messageData: z.discriminatedUnion("typeMessage", [
    z.object({
      typeMessage: z.literal("textMessage"),
      textMessageData: z.object({ textMessage: z.string() }),
      quotedMessage: quoted,
    }),
    z.object({
      typeMessage: z.literal("extendedTextMessage"),
      extendedTextMessageData: z.object({ text: z.string() }),
      quotedMessage: quoted,
    }),
    z.object({
      typeMessage: z.literal("quotedMessage"),
      extendedTextMessageData: z.object({
        text: z.string(),
        stanzaId: z.string(),
      }),
    }),
  ]),
});

export function parseGroupMessage(payload: unknown): GroupMessage | null {
  const parsed = webhookSchema.safeParse(payload);
  if (!parsed.success) return null;

  const { idMessage, senderData, messageData } = parsed.data;
  const base = {
    id: idMessage,
    chatId: senderData.chatId,
    senderName:
      senderData.senderName || senderData.senderContactName || "Majitel",
  };

  switch (messageData.typeMessage) {
    case "textMessage":
      return {
        ...base,
        text: messageData.textMessageData.textMessage,
        quotedMessageId: messageData.quotedMessage?.stanzaId ?? null,
      };
    case "extendedTextMessage":
      return {
        ...base,
        text: messageData.extendedTextMessageData.text,
        quotedMessageId: messageData.quotedMessage?.stanzaId ?? null,
      };
    case "quotedMessage":
      return {
        ...base,
        text: messageData.extendedTextMessageData.text,
        quotedMessageId: messageData.extendedTextMessageData.stanzaId,
      };
  }
}
