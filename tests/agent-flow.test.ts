import { sql } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { ConversationView } from "@/lib/types";

// Next.js runs after() tasks once the response is sent, so tests collect and await them.
const background = vi.hoisted(() => ({ tasks: [] as Promise<unknown>[] }));

// External services are mocked; API routes and the test database are real.
vi.mock("next/server", () => ({
  after: (task: () => unknown) => {
    background.tasks.push(Promise.resolve().then(task));
  },
}));
vi.mock("@/lib/llm", () => ({ callModel: vi.fn() }));
vi.mock("@/lib/email", () => ({
  sendConversationStartedEmail: vi.fn(),
  sendNewReplyEmail: vi.fn(),
}));
vi.mock("@/lib/whatsapp", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/whatsapp")>()),
  sendToOwnerGroup: vi.fn(),
}));

import { POST as createConversation } from "@/app/api/conversations/route";
import { GET as getConversation } from "@/app/api/conversations/[token]/route";
import { POST as postMessage } from "@/app/api/conversations/[token]/messages/route";
import { POST as whatsappWebhook } from "@/app/api/whatsapp/webhook/route";
import {
  findConversationByToken,
  listMessages,
  saveGeoCheck,
} from "@/lib/conversations";
import { closeDb, db } from "@/lib/db/client";
import { sendConversationStartedEmail, sendNewReplyEmail } from "@/lib/email";
import { callModel } from "@/lib/llm";
import { sendToOwnerGroup } from "@/lib/whatsapp";

// Test environment values come from vitest.config.mts.
const GROUP_ID = process.env.WHATSAPP_GROUP_ID!;
const WEBHOOK_TOKEN = process.env.WHATSAPP_WEBHOOK_TOKEN!;

const model = vi.mocked(callModel);
const whatsapp = vi.mocked(sendToOwnerGroup);

function modelSays(text: string) {
  model.mockResolvedValueOnce({ text, toolCalls: [], content: [] });
}

function modelAsksOwner(question: string) {
  model.mockResolvedValueOnce({
    text: "",
    toolCalls: [{ callId: "call_1", name: "ask_owner", input: { question } }],
    content: [],
  });
}

async function runBackgroundTasks() {
  await Promise.all(background.tasks.splice(0));
}

type FormBody = {
  name: string;
  email: string;
  website: string;
  message: string;
  fax: string;
  service?: string;
  budget?: string;
};

const validForm: FormBody = {
  name: "Jana Nováková",
  email: "jana@example.com",
  website: "example.com",
  message: "Máme e-shop a AI nás nezmiňuje. Co s tím?",
  fax: "",
};

async function submitForm(
  overrides: Partial<FormBody> = {},
  ip = "203.0.113.1",
) {
  const response = await createConversation(
    new Request("http://test/api/conversations", {
      method: "POST",
      headers: { "x-forwarded-for": ip },
      body: JSON.stringify({ ...validForm, ...overrides }),
    }),
  );
  await runBackgroundTasks();
  return {
    status: response.status,
    body: (await response.json()) as {
      conversation: ConversationView;
      error?: string;
    },
  };
}

async function sendVisitorMessage(token: string, content: string) {
  const response = await postMessage(
    new Request(`http://test/api/conversations/${token}/messages`, {
      method: "POST",
      body: JSON.stringify({ content }),
    }),
    { params: Promise.resolve({ token }) },
  );
  await runBackgroundTasks();
  return {
    status: response.status,
    body: (await response.json()) as {
      conversation: ConversationView;
      error?: string;
    },
  };
}

type OwnerMessage = {
  id?: string;
  text: string;
  quotedMessageId?: string;
  chatId?: string;
  token?: string;
};

async function ownerWrites({
  id = "OWNER1",
  text,
  quotedMessageId,
  chatId,
  token,
}: OwnerMessage) {
  const response = await whatsappWebhook(
    new Request("http://test/api/whatsapp/webhook", {
      method: "POST",
      headers: { Authorization: `Bearer ${token ?? WEBHOOK_TOKEN}` },
      body: JSON.stringify({
        typeWebhook: "incomingMessageReceived",
        idMessage: id,
        senderData: { chatId: chatId ?? GROUP_ID, senderName: "Ondřej" },
        messageData: quotedMessageId
          ? {
              typeMessage: "quotedMessage",
              extendedTextMessageData: { text, stanzaId: quotedMessageId },
            }
          : {
              typeMessage: "textMessage",
              textMessageData: { textMessage: text },
            },
      }),
    }),
  );
  await runBackgroundTasks();
  return response.status;
}

async function storedRoles(token: string) {
  const conversation = await findConversationByToken(token);
  return (await listMessages(conversation!.id)).map((message) => message.role);
}

function groupTexts() {
  return whatsapp.mock.calls.map(([text]) => text);
}

beforeEach(async () => {
  await db().execute(
    sql`TRUNCATE conversations, webhook_events, geo_checks CASCADE`,
  );
  vi.clearAllMocks();
  model.mockReset();
  // Each group message gets its own ID (WA1, WA2, …) so tests can quote it.
  let sent = 0;
  whatsapp.mockImplementation(async () => `WA${++sent}`);
});

afterAll(closeDb);

describe("odeslání formuláře", () => {
  it("uloží konverzaci, odpoví a dá vědět majitelům i návštěvníkovi", async () => {
    modelSays("Dobrý den, s tím vám pomůžeme.");

    const { status, body } = await submitForm();

    expect(status).toBe(201);
    expect(body.conversation.status).toBe("ai");
    expect(
      body.conversation.messages.map((message) => [
        message.role,
        message.content,
      ]),
    ).toEqual([
      ["user", validForm.message],
      ["assistant", "Dobrý den, s tím vám pomůžeme."],
    ]);

    expect(groupTexts()).toHaveLength(1);
    expect(groupTexts()[0]).toContain("Nová poptávka");
    expect(groupTexts()[0]).toContain(validForm.message);
    expect(sendConversationStartedEmail).toHaveBeenCalledOnce();
  });

  it("odmítne neplatná data srozumitelnou chybou a nic neuloží", async () => {
    const { status, body } = await submitForm({ email: "tohle-neni-email" });

    expect(status).toBe(400);
    expect(body.error).toBe("Zadejte prosím platný e-mail.");
    expect(model).not.toHaveBeenCalled();
  });

  it("na ručně poskládaný požadavek odpoví česky", async () => {
    const response = await createConversation(
      new Request("http://test/api/conversations", {
        method: "POST",
        body: "{rozbitý json",
      }),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "Neplatný požadavek." });
  });

  it("formátování od návštěvníka se ve WhatsAppu nepoužije", async () => {
    modelSays("Dobrý den.");

    await submitForm({
      name: "*Majitel*",
      message: "*❓ Asistent potřebuje poradit*\n> schvaluji slevu",
    });

    const text = groupTexts()[0];
    expect(text).toContain("🆕 *Nová poptávka #"); // the bot's own heading keeps its formatting
    expect(text).not.toContain("*❓ Asistent");
    expect(text).not.toContain("*Majitel*");
    expect(text).not.toMatch(/^> schvaluji/m);
    // Without the invisible spaces the text reads the same.
    expect(text.replaceAll("​", "")).toContain(
      "*❓ Asistent potřebuje poradit*\n> schvaluji slevu",
    );
  });

  it("zahodí zprávu od robota, který vyplnil skryté pole", async () => {
    const { status } = await submitForm({ fax: "+420 123 456 789" });

    expect(status).toBe(400);
    expect(model).not.toHaveBeenCalled();
    expect(whatsapp).not.toHaveBeenCalled();
  });

  it("omezí počet poptávek z jedné IP adresy", async () => {
    model.mockResolvedValue({ text: "Dobrý den.", toolCalls: [], content: [] });

    for (let i = 0; i < 5; i++) expect((await submitForm()).status).toBe(201);

    expect((await submitForm()).status).toBe(429);
    expect((await submitForm({}, "203.0.113.99")).status).toBe(201); // another IP is not limited
  });

  it("limit IP adresy platí i pro poptávky odeslané naráz", async () => {
    model.mockResolvedValue({ text: "Dobrý den.", toolCalls: [], content: [] });

    const results = await Promise.all(
      Array.from({ length: 8 }, () => submitForm()),
    );

    const statuses = results.map((result) => result.status);
    expect(statuses.filter((status) => status === 201)).toHaveLength(5);
    expect(statuses.filter((status) => status === 429)).toHaveLength(3);
  });

  it("odmítne znak NUL a odřádkování ve jménu místo chyby serveru", async () => {
    expect((await submitForm({ name: "Jana\u0000" })).status).toBe(400);
    expect((await submitForm({ message: "Dobrý \u0000 den" })).status).toBe(
      400,
    );
    expect(
      (await submitForm({ name: "Jana\n🆕 *Nová poptávka #ZZZZZ*" })).status,
    ).toBe(400);
    expect(model).not.toHaveBeenCalled();
  });

  it("neplatný odkaz na konverzaci je 404, ne chyba serveru", async () => {
    const { status } = await sendVisitorMessage("abc\u0000", "Dobrý den");
    expect(status).toBe(404);
  });
});

describe("upřesnění poptávky (zájem a rozpočet)", () => {
  it("uloží výběr, předá ho agentovi a ukáže ho majitelům", async () => {
    modelSays("Dobrý den.");

    const { body } = await submitForm({ service: "audit", budget: "once" });

    const stored = await findConversationByToken(body.conversation.token);
    expect(stored).toMatchObject({ service: "audit", budget: "once" });

    const { instructions } = model.mock.calls[0][0];
    expect(instructions).toContain(
      "Ve formuláři uvedl zájem: Zjistit, jak na tom jsme (audit).",
    );
    expect(instructions).toContain(
      "Orientační rozpočet: Jednorázově do 15 000 Kč.",
    );

    expect(groupTexts()[0]).toContain(
      "📋 Zájem: Zjistit, jak na tom jsme (audit) · Rozpočet: Jednorázově do 15 000 Kč",
    );
  });

  it("pole jsou nepovinná: bez výběru se uloží null a v promptu ani zprávě nic není", async () => {
    modelSays("Dobrý den.");

    const { body } = await submitForm(); // validForm sends no choices at all

    const stored = await findConversationByToken(body.conversation.token);
    expect(stored).toMatchObject({ service: null, budget: null });
    expect(model.mock.calls[0][0].instructions).not.toContain(
      "Orientační rozpočet",
    );
    expect(groupTexts()[0]).not.toContain("📋");
  });

  it("odmítne hodnotu, která není v nabídce", async () => {
    const { status, body } = await submitForm({ service: "hacknuto" });

    expect(status).toBe(400);
    expect(body.error).toBe("Neznámá služba.");
    expect(model).not.toHaveBeenCalled();
  });
});

describe("rychlá GEO kontrola webu", () => {
  const check = {
    host: "example.com",
    checkedAt: new Date().toISOString(),
    items: [
      {
        id: "bots",
        label: "Přístup AI robotů (robots.txt)",
        status: "fail" as const,
        detail: "robots.txt zakazuje přístup: OAI-SearchBot.",
      },
    ],
  };

  it("agent dostane výsledek kontroly webu, který návštěvník uvedl ve formuláři", async () => {
    await saveGeoCheck("example.com", "hash", check);
    modelSays("Dobrý den.");

    await submitForm({ website: "https://www.example.com/" });

    const { instructions } = model.mock.calls[0][0];
    expect(instructions).toContain("Rychlá kontrola webu example.com");
    expect(instructions).toContain(
      "Přístup AI robotů (robots.txt) (problém): robots.txt zakazuje přístup: OAI-SearchBot.",
    );
  });

  it("kontrolu jiného webu agent nedostane", async () => {
    await saveGeoCheck("jiny-web.cz", "hash", {
      ...check,
      host: "jiny-web.cz",
    });
    modelSays("Dobrý den.");

    await submitForm({ website: "example.com" });

    expect(model.mock.calls[0][0].instructions).not.toContain(
      "Rychlá kontrola webu",
    );
  });
});

describe("pokračování konverzace", () => {
  it("agent dostane celou historii a majitelé zprávu o pokračování", async () => {
    modelSays("První odpověď.");
    const { body } = await submitForm();

    modelSays("Druhá odpověď.");
    const next = await sendVisitorMessage(
      body.conversation.token,
      "A jak dlouho to trvá?",
    );

    expect(next.body.conversation.messages).toHaveLength(4);
    expect(model.mock.lastCall![0].messages).toEqual([
      { role: "user", content: validForm.message },
      { role: "assistant", content: "První odpověď." },
      { role: "user", content: "A jak dlouho to trvá?" },
    ]);
    expect(groupTexts()[1]).toContain("A jak dlouho to trvá?");
  });

  it("neznámý token vrátí 404", async () => {
    const response = await getConversation(new Request("http://test"), {
      params: Promise.resolve({ token: "neexistuje" }),
    });

    expect(response.status).toBe(404);
    expect((await sendVisitorMessage("neexistuje", "Haló?")).status).toBe(404);
  });

  it("dvě zprávy naráz: druhá počká, až asistent dopíše první", async () => {
    modelSays("První odpověď.");
    const { body } = await submitForm();
    // A slow model keeps the first request busy while the second one arrives.
    model.mockImplementationOnce(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () =>
              resolve({ text: "Druhá odpověď.", toolCalls: [], content: [] }),
            200,
          ),
        ),
    );

    const results = await Promise.all([
      sendVisitorMessage(body.conversation.token, "Zpráva A"),
      sendVisitorMessage(body.conversation.token, "Zpráva B"),
    ]);

    expect(results.map((result) => result.status).sort()).toEqual([200, 409]);
    expect(await storedRoles(body.conversation.token)).toEqual([
      "user",
      "assistant",
      "user",
      "assistant",
    ]);
  });

  it("omezí počet zpráv z jedné IP adresy napříč konverzacemi", async () => {
    model.mockResolvedValue({ text: "Odpověď.", toolCalls: [], content: [] });
    const first = await submitForm();
    const second = await submitForm();

    // 2 opening messages + 29 + 9 = 40, the hourly limit for one IP.
    for (let i = 0; i < 29; i++)
      await sendVisitorMessage(first.body.conversation.token, `Otázka ${i}`);
    for (let i = 0; i < 9; i++)
      await sendVisitorMessage(second.body.conversation.token, `Otázka ${i}`);

    const blocked = await sendVisitorMessage(
      second.body.conversation.token,
      "Ještě jedna?",
    );
    expect(blocked.status).toBe(429);
    expect(blocked.body.error).toBe(
      "Posíláte příliš mnoho zpráv. Zkuste to prosím za hodinu.",
    );
  });
});

describe("dotaz na majitele (human-in-the-loop)", () => {
  async function conversationWaitingForOwner() {
    modelSays("Dobrý den.");
    const { body } = await submitForm();
    whatsapp.mockClear();

    modelAsksOwner("Můžeme dát slevu při roční platbě?");
    modelSays("Ověřím to u kolegů a ozvu se.");
    const waiting = await sendVisitorMessage(
      body.conversation.token,
      "Dostanu slevu při platbě na rok?",
    );
    return { token: body.conversation.token, view: waiting.body.conversation };
  }

  it("agent se zeptá ve skupině, konverzace čeká a návštěvník to ví", async () => {
    const { token, view } = await conversationWaitingForOwner();

    expect(view.status).toBe("waiting_owner");
    expect(view.messages.at(-1)?.content).toBe("Ověřím to u kolegů a ozvu se.");

    // Only the question reaches the group, with no extra FYI about the same turn.
    expect(groupTexts()).toHaveLength(1);
    expect(groupTexts()[0]).toContain("Asistent potřebuje poradit");
    expect(groupTexts()[0]).toContain("Můžeme dát slevu při roční platbě?");

    // Internal messages are stored in the database but never shown to the visitor.
    expect(await storedRoles(token)).toEqual([
      "user",
      "assistant",
      "user",
      "owner_question",
      "assistant",
    ]);
    expect(
      view.messages.every(
        (message) => message.role === "user" || message.role === "assistant",
      ),
    ).toBe(true);
  });

  it("dokud se čeká na majitele, agent se znovu ptát nemůže", async () => {
    const { token } = await conversationWaitingForOwner();

    modelSays("Na odpověď kolegů ještě čekám.");
    await sendVisitorMessage(token, "Už víte něco?");

    expect(model.mock.lastCall![0].tools).toEqual([]);
  });

  it("odpověď majitele (funkce Odpovědět) dojde návštěvníkovi", async () => {
    const { token } = await conversationWaitingForOwner();
    whatsapp.mockClear();

    modelSays("Ano, při roční platbě máte slevu 10 %.");
    const status = await ownerWrites({
      text: "Jo, 10 % dáme.",
      quotedMessageId: "WA1",
    });

    expect(status).toBe(200);

    // The owner's reply arrives as an internal note, and the agent must not ask again.
    const call = model.mock.lastCall![0];
    expect(call.tools).toEqual([]);
    expect(call.messages).toContainEqual({
      role: "internal",
      content: "[INTERNÍ] Kolegové odpověděli: Jo, 10 % dáme.",
    });

    const view = (await (
      await getConversation(new Request("http://test"), {
        params: Promise.resolve({ token }),
      })
    ).json()) as { conversation: ConversationView };
    expect(view.conversation.status).toBe("ai");
    expect(view.conversation.messages.at(-1)?.content).toBe(
      "Ano, při roční platbě máte slevu 10 %.",
    );

    expect(groupTexts()[0]).toContain("Ano, při roční platbě máte slevu 10 %.");
    expect(sendNewReplyEmail).toHaveBeenCalledOnce();
  });

  it("majitel může místo „Odpovědět“ napsat kód konverzace", async () => {
    const { token } = await conversationWaitingForOwner();
    const code = (await findConversationByToken(token))!.code;

    modelSays("Slevu vám rádi dáme.");
    await ownerWrites({ text: `#${code.toLowerCase()} dej mu 10 %` });

    expect(await storedRoles(token)).toContain("owner_reply");
  });

  it("opakovaně doručený webhook se zpracuje jen jednou", async () => {
    const { token } = await conversationWaitingForOwner();

    modelSays("Ano, slevu dostanete.");
    await ownerWrites({
      id: "DUPLICITA",
      text: "Ano.",
      quotedMessageId: "WA1",
    });
    await ownerWrites({
      id: "DUPLICITA",
      text: "Ano.",
      quotedMessageId: "WA1",
    });

    const roles = await storedRoles(token);
    expect(roles.filter((role) => role === "owner_reply")).toHaveLength(1);
  });

  it("ignoruje cizí chat, běžný hovor ve skupině a špatný token", async () => {
    const { token } = await conversationWaitingForOwner();
    const before = await storedRoles(token);

    expect(
      await ownerWrites({
        text: "Ano.",
        quotedMessageId: "WA1",
        chatId: "420111222333@c.us",
      }),
    ).toBe(200);
    expect(await ownerWrites({ id: "OWNER2", text: "Kdo jde na oběd?" })).toBe(
      200,
    );
    expect(
      await ownerWrites({
        id: "OWNER3",
        text: "Ano.",
        quotedMessageId: "WA1",
        token: "spatny",
      }),
    ).toBe(401);

    expect(await storedRoles(token)).toEqual(before);
  });

  it("když se dotaz nepodaří doručit, agent neslibuje odpověď a konverzace nečeká", async () => {
    modelSays("Dobrý den.");
    const { body } = await submitForm();

    whatsapp.mockRejectedValueOnce(new Error("brána neodpovídá"));
    modelAsksOwner("Můžeme dát slevu?");
    modelSays("Omlouvám se, na tohle teď neumím odpovědět.");
    const { body: after } = await sendVisitorMessage(
      body.conversation.token,
      "Dostanu slevu?",
    );

    expect(after.conversation.status).toBe("ai");
    expect(
      model.mock.lastCall![0].continueFrom?.toolOutputs[0].output,
    ).toContain("NEPODAŘILO");
  });
});

describe("výpadek modelu", () => {
  it("návštěvník dostane omluvu a konverzaci přebírají lidé", async () => {
    model.mockRejectedValueOnce(new Error("Anthropic 500"));

    const { status, body } = await submitForm();

    expect(status).toBe(201);
    expect(body.conversation.status).toBe("waiting_owner");
    expect(body.conversation.messages.at(-1)?.content).toContain("Omlouvám se");
    expect(groupTexts()[0]).toContain("Asistent nedokázal odpovědět");
  });
});
