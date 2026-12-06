import { sql } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { FetchedPage } from "@/lib/safe-fetch";
import type { GeoCheckResult } from "@/lib/types";

// Same mocking style as agent-flow.test.ts: after() tasks are collected, external services are mocked.
const background = vi.hoisted(() => ({ tasks: [] as Promise<unknown>[] }));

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
vi.mock("@/lib/safe-fetch", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/safe-fetch")>()),
  fetchPublicText: vi.fn(),
}));

import { POST as createConversation } from "@/app/api/conversations/route";
import { GET as getConversation } from "@/app/api/conversations/[token]/route";
import { POST as geoCheck } from "@/app/api/geo-check/route";
import { getTranslations } from "@/content/translations";
import { findConversationByToken } from "@/lib/conversations";
import { closeDb, db } from "@/lib/db/client";
import { callModel } from "@/lib/llm";
import { fetchPublicText } from "@/lib/safe-fetch";

const model = vi.mocked(callModel);
const fetchPage = vi.mocked(fetchPublicText);

function page(text: string, status = 200): FetchedPage {
  return { status, text, contentType: "text/html", robotsTag: "" };
}

const validForm = {
  name: "Jane Smith",
  email: "jane@example.com",
  website: "example.com",
  message: "AI does not mention our shop. What can we do?",
  fax: "",
};

function post(url: string, body: unknown, language?: string) {
  return new Request(`http://test${url}`, {
    method: "POST",
    headers: {
      "x-forwarded-for": "203.0.113.50",
      ...(language ? { "accept-language": language } : {}),
    },
    body: JSON.stringify(body),
  });
}

async function submitForm(body: object, language?: string) {
  const response = await createConversation(
    post("/api/conversations", body, language),
  );
  await Promise.all(background.tasks.splice(0));
  return {
    status: response.status,
    body: (await response.json()) as {
      conversation?: { token: string };
      error?: string;
    },
  };
}

async function check(url: string, language?: string) {
  const response = await geoCheck(post("/api/geo-check", { url }, language));
  return {
    status: response.status,
    body: (await response.json()) as {
      result?: GeoCheckResult;
      error?: string;
    },
  };
}

beforeEach(async () => {
  await db().execute(
    sql`TRUNCATE conversations, webhook_events, geo_checks CASCADE`,
  );
  vi.clearAllMocks();
  model.mockReset();
  model.mockResolvedValue({ text: "Hello!", toolCalls: [], content: [] });
  fetchPage.mockReset();
});

afterAll(closeDb);

describe("chybové hlášky podle Accept-Language", () => {
  it("angličtina: neplatné tělo vrátí anglickou hlášku", async () => {
    const { status, body } = await submitForm(
      { nonsense: true },
      "en-US,en;q=0.9",
    );
    expect(status).toBe(400);
    expect(body.error).toBe(getTranslations("en").api.invalidRequest);
  });

  it("angličtina: chybu pole (krátké jméno) vrátí anglicky", async () => {
    const { body } = await submitForm({ ...validForm, name: "J" }, "en");
    expect(body.error).toBe(getTranslations("en").api.nameRequired);
  });

  it("čeština zůstává výchozí bez hlavičky i s jiným jazykem", async () => {
    expect((await submitForm({ nonsense: true })).body.error).toBe(
      "Neplatný požadavek.",
    );
    expect((await submitForm({ nonsense: true }, "de-DE")).body.error).toBe(
      "Neplatný požadavek.",
    );
  });

  it("neexistující konverzace: 404 v jazyce požadavku", async () => {
    const ask = (language?: string) =>
      getConversation(
        new Request("http://test/api/conversations/x", {
          headers: language ? { "accept-language": language } : {},
        }),
        { params: Promise.resolve({ token: "x" }) },
      );
    expect((await (await ask("en")).json()).error).toBe(
      getTranslations("en").api.conversationNotFound,
    );
    expect((await (await ask()).json()).error).toBe(
      "Konverzace nebyla nalezena.",
    );
  });
});

describe("jazyk konverzace", () => {
  it("uloží locale z těla požadavku", async () => {
    const { status, body } = await submitForm(
      { ...validForm, locale: "en" },
      "en",
    );
    expect(status).toBe(201);
    expect(
      (await findConversationByToken(body.conversation!.token))?.locale,
    ).toBe("en");
  });

  it("bez locale se uloží čeština", async () => {
    const { body } = await submitForm(validForm);
    expect(
      (await findConversationByToken(body.conversation!.token))?.locale,
    ).toBe("cs");
  });
});

describe("kontrola webu v angličtině", () => {
  const home = `<html><head><title>Shop</title></head><body>${"We sell steel. ".repeat(100)}</body></html>`;

  function siteReturns() {
    fetchPage.mockImplementation(async (url: URL) =>
      url.pathname === "/" ? page(home) : page("Not found", 404),
    );
  }

  it("vrátí anglické popisky a locale en", async () => {
    siteReturns();
    const { status, body } = await check("shop.example", "en");
    expect(status).toBe(200);
    expect(body.result?.locale).toBe("en");
    expect(body.result?.items.find((item) => item.id === "bots")?.label).toBe(
      "AI crawler access (robots.txt)",
    );
  });

  it("bez hlavičky zůstává čeština", async () => {
    siteReturns();
    const { body } = await check("shop2.example");
    expect(body.result?.locale).toBe("cs");
    expect(body.result?.items.find((item) => item.id === "bots")?.label).toBe(
      "Přístup AI robotů (robots.txt)",
    );
  });

  it("nedostupný web: anglická chyba", async () => {
    fetchPage.mockRejectedValue(new Error("down"));
    const { status, body } = await check("down.example", "en");
    expect(status).toBe(422);
    expect(body.error).toBe(getTranslations("en").api.siteUnreachable);
  });

  it("uložený výsledek se nesdílí mezi jazyky", async () => {
    siteReturns();
    await check("shared.example", "en");
    const { body } = await check("shared.example", "cs");
    expect(body.result?.locale).toBe("cs");
  });
});
