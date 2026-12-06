import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Conversation } from "@/lib/db/schema";

// External services are mocked; only the language-dependent logic is real.
const mocks = vi.hoisted(() => ({
  resendSend: vi.fn(),
  runAgent: vi.fn(),
  addMessage: vi.fn(),
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: mocks.resendSend };
  },
}));
vi.mock("@/lib/env", () => ({
  env: () => ({ RESEND_API_KEY: "test-key", EMAIL_FROM: "test@example.com" }),
}));
vi.mock("@/lib/agent/agent", () => ({ runAgent: mocks.runAgent }));
vi.mock("@/lib/conversations", () => ({
  addMessage: mocks.addMessage,
  findConversationById: vi.fn(),
  recordOwnerNotification: vi.fn(),
  setConversationStatus: vi.fn(),
}));
vi.mock("@/lib/whatsapp", () => ({
  sendToOwnerGroup: vi.fn().mockResolvedValue("WA1"),
}));

import { buildInstructions } from "@/lib/agent/prompt";
import { handleVisitorMessage } from "@/lib/agent/flows";
import { sendConversationStartedEmail, sendNewReplyEmail } from "@/lib/email";
import { newConversationMessage } from "@/lib/owner-messages";

function conversation(overrides: Partial<Conversation> = {}): Conversation {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    token: "tok123",
    code: "T1",
    name: "Jana",
    email: "jana@example.com",
    website: null,
    service: null,
    budget: null,
    locale: "cs",
    status: "ai",
    ipHash: "test",
    createdAt: new Date(),
    ...overrides,
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.resendSend.mockResolvedValue({ error: null });
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("buildInstructions", () => {
  it("pro angličtinu obsahuje anglické pravidlo a nezmiňuje českou větu", () => {
    const prompt = buildInstructions(conversation({ locale: "en" }));

    expect(prompt).toContain("Write in English");
    expect(prompt).toContain("CZK 12,900");
    expect(prompt).toContain("in Czech");
    expect(prompt).not.toContain("Česky a vykáš");
  });

  it("pro češtinu zůstává pravidlo beze změny", () => {
    const prompt = buildInstructions(conversation({ locale: "cs" }));

    expect(prompt).toContain(
      "- Česky a vykáš. Pokud návštěvník píše jiným jazykem, odpovídej v jeho jazyce.",
    );
    expect(prompt).not.toContain("Write in English");
  });
});

describe("handleVisitorMessage při selhání agenta", () => {
  it("anglické konverzaci odpoví anglicky", async () => {
    mocks.runAgent.mockRejectedValue(new Error("boom"));

    const turn = await handleVisitorMessage(
      conversation({ locale: "en" }),
      "Hello",
      true,
    );

    expect(turn.reply).toMatch(/^I am sorry/);
    expect(mocks.addMessage).toHaveBeenCalledWith(
      expect.anything(),
      "assistant",
      turn.reply,
    );
  });

  it("česká konverzace dostane původní českou větu", async () => {
    mocks.runAgent.mockRejectedValue(new Error("boom"));

    const turn = await handleVisitorMessage(conversation(), "Ahoj", true);

    expect(turn.reply).toMatch(/^Omlouvám se, teď se mi nedaří odpovědět/);
  });
});

describe("e-maily", () => {
  it("anglický e-mail má anglický předmět a odkaz s /en/k/", async () => {
    await sendConversationStartedEmail(conversation({ locale: "en" }));

    const mail = mocks.resendSend.mock.calls[0][0];
    expect(mail.subject).toMatch(/^Your conversation with/);
    expect(mail.text).toContain("/en/k/tok123");
  });

  it("anglický e-mail s novou odpovědí má anglický předmět a odkaz s /en/k/", async () => {
    await sendNewReplyEmail(conversation({ locale: "en" }), "Hi there");

    const mail = mocks.resendSend.mock.calls[0][0];
    expect(mail.subject).toMatch(/^New reply from/);
    expect(mail.text).toContain("Hi there");
    expect(mail.text).toContain("/en/k/tok123");
  });

  it("český e-mail zůstává český a odkaz je bez prefixu", async () => {
    await sendConversationStartedEmail(conversation());

    const mail = mocks.resendSend.mock.calls[0][0];
    expect(mail.subject).toMatch(/^Vaše konverzace s/);
    expect(mail.text).toContain("/k/tok123");
    expect(mail.text).not.toContain("/en/");
  });
});

describe("zprávy pro tým", () => {
  it("u anglické konverzace přidají řádek s vlajkou, odkaz zůstává /k/", () => {
    const text = newConversationMessage(
      conversation({ locale: "en" }),
      "Hello",
      "Hi",
    );

    expect(text).toContain("🇬🇧 Píše z anglické verze webu");
    expect(text).toContain("/k/tok123");
    expect(text).not.toContain("/en/k/");
  });

  it("u české konverzace řádek není", () => {
    expect(
      newConversationMessage(conversation(), "Ahoj", "Dobrý den"),
    ).not.toContain("🇬🇧");
  });
});
