import { describe, expect, it } from "vitest";
import { isWebhookAuthorized, parseGroupMessage } from "@/lib/whatsapp";

// Test env values come from vitest.config.mts.
const GROUP_ID = process.env.WHATSAPP_GROUP_ID!;
const WEBHOOK_TOKEN = process.env.WHATSAPP_WEBHOOK_TOKEN!;

// Payload shapes follow the Green API webhook docs.
const base = {
  typeWebhook: "incomingMessageReceived",
  idMessage: "MSG1",
  timestamp: 1,
  senderData: {
    chatId: GROUP_ID,
    sender: "420700000000@c.us",
    senderName: "Ondřej",
  },
};

describe("parseGroupMessage", () => {
  it("přečte obyčejnou textovou zprávu", () => {
    const message = parseGroupMessage({
      ...base,
      messageData: {
        typeMessage: "textMessage",
        textMessageData: { textMessage: "Ahoj" },
      },
    });

    expect(message).toEqual({
      id: "MSG1",
      chatId: GROUP_ID,
      senderName: "Ondřej",
      text: "Ahoj",
      quotedMessageId: null,
    });
  });

  it("u odpovědi na zprávu vrátí ID původní zprávy", () => {
    const message = parseGroupMessage({
      ...base,
      messageData: {
        typeMessage: "quotedMessage",
        extendedTextMessageData: {
          text: "Ano, slevu dáme.",
          stanzaId: "BOT42",
        },
      },
    });

    expect(message?.text).toBe("Ano, slevu dáme.");
    expect(message?.quotedMessageId).toBe("BOT42");
  });

  it("přečte i rozšířenou textovou zprávu (např. s odkazem)", () => {
    const message = parseGroupMessage({
      ...base,
      messageData: {
        typeMessage: "extendedTextMessage",
        extendedTextMessageData: { text: "Koukni na https://example.com" },
      },
    });

    expect(message?.text).toBe("Koukni na https://example.com");
    expect(message?.quotedMessageId).toBeNull();
  });

  it("přijme i zprávu, kterou majitel účtu napsal ze svého telefonu", () => {
    const message = parseGroupMessage({
      ...base,
      typeWebhook: "outgoingMessageReceived",
      messageData: {
        typeMessage: "textMessage",
        textMessageData: { textMessage: "Ano." },
      },
    });

    expect(message?.text).toBe("Ano.");
  });

  it("ignoruje zprávy odeslané botem a vše, co není text", () => {
    const text = {
      typeMessage: "textMessage",
      textMessageData: { textMessage: "Ahoj" },
    };
    expect(
      parseGroupMessage({
        ...base,
        typeWebhook: "outgoingAPIMessageReceived",
        messageData: text,
      }),
    ).toBeNull();
    expect(
      parseGroupMessage({ ...base, typeWebhook: "outgoingMessageStatus" }),
    ).toBeNull();
    expect(
      parseGroupMessage({
        ...base,
        messageData: { typeMessage: "imageMessage" },
      }),
    ).toBeNull();
    expect(parseGroupMessage(null)).toBeNull();
    expect(parseGroupMessage("nesmysl")).toBeNull();
  });
});

describe("isWebhookAuthorized", () => {
  it("pustí jen správný Bearer token", () => {
    expect(isWebhookAuthorized(`Bearer ${WEBHOOK_TOKEN}`)).toBe(true);
    expect(isWebhookAuthorized("Bearer spatny-token")).toBe(false);
    expect(isWebhookAuthorized(WEBHOOK_TOKEN)).toBe(false);
    expect(isWebhookAuthorized(null)).toBe(false);
  });
});
