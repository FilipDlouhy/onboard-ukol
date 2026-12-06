import { sql } from "drizzle-orm";
import { NextRequest } from "next/server";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { isAdminAuthorized } from "@/lib/admin-auth";
import {
  addMessage,
  createConversation,
  listConversationSummaries,
  setConversationStatus,
} from "@/lib/conversations";
import { closeDb, db } from "@/lib/db/client";
import { proxy } from "@/proxy";

// Test env, including ADMIN_PASSWORD, comes from vitest.config.mts.
const PASSWORD = process.env.ADMIN_PASSWORD!;

function basicAuth(user: string, password: string) {
  return `Basic ${Buffer.from(`${user}:${password}`).toString("base64")}`;
}

describe("heslo do přehledu (isAdminAuthorized)", () => {
  it("pustí se správným heslem, jméno je libovolné", () => {
    expect(isAdminAuthorized(basicAuth("ondrej", PASSWORD))).toBe(true);
    expect(isAdminAuthorized(basicAuth("", PASSWORD))).toBe(true);
  });

  it("nepustí se špatným nebo chybějícím heslem", () => {
    expect(isAdminAuthorized(null)).toBe(false);
    expect(isAdminAuthorized(basicAuth("ondrej", "spatne-heslo"))).toBe(false);
    expect(isAdminAuthorized(basicAuth("ondrej", `${PASSWORD} `))).toBe(false);
    expect(isAdminAuthorized(basicAuth("ondrej", ""))).toBe(false);
  });

  it("nepustí s hlavičkou v jiném tvaru", () => {
    expect(isAdminAuthorized(`Bearer ${PASSWORD}`)).toBe(false);
    expect(
      isAdminAuthorized(`Basic ${Buffer.from(PASSWORD).toString("base64")}`),
    ).toBe(false);
  });

  it("jméno a heslo dělí na první dvojtečce, stejně jako prohlížeč", () => {
    // A username cannot contain a colon, so the extra colon belongs to the password, as in browsers.
    expect(isAdminAuthorized(basicAuth("ondrej:navic", PASSWORD))).toBe(false);
  });
});

describe("proxy a jazyk stránky", () => {
  it("české adresy bez předpony obslouží z /cs, anglické nechá být", () => {
    expect(
      proxy(new NextRequest("http://test/")).headers.get(
        "x-middleware-rewrite",
      ),
    ).toBe("http://test/cs");
    expect(
      proxy(new NextRequest("http://test/k/abc")).headers.get(
        "x-middleware-rewrite",
      ),
    ).toBe("http://test/cs/k/abc");
    expect(
      proxy(new NextRequest("http://test/en/k/abc")).headers.get(
        "x-middleware-next",
      ),
    ).toBe("1");
  });

  it("heslo chce i u /cs/admin a /en/admin", () => {
    expect(proxy(new NextRequest("http://test/cs/admin")).status).toBe(401);
    expect(proxy(new NextRequest("http://test/en/admin/x")).status).toBe(401);
  });
});

describe("proxy před /admin", () => {
  function requestAdmin(authorization?: string) {
    return proxy(
      new NextRequest("http://test/admin", {
        headers: authorization ? { authorization } : {},
      }),
    );
  }

  it("bez hesla vrátí 401 a výzvu k přihlášení", async () => {
    const response = requestAdmin();

    expect(response.status).toBe(401);
    expect(response.headers.get("WWW-Authenticate")).toMatch(/^Basic realm=/);
    expect(await response.text()).not.toContain("@"); // The 401 body is a message, never data.
  });

  it("se špatným heslem vrátí 401", () => {
    expect(requestAdmin(basicAuth("x", "spatne-heslo")).status).toBe(401);
  });

  it("se správným heslem požadavek pustí dál", () => {
    const response = requestAdmin(basicAuth("x", PASSWORD));

    expect(response.status).toBe(200);
    // Czech pages are served from app/[locale] with locale "cs".
    expect(response.headers.get("x-middleware-rewrite")).toBe(
      "http://test/cs/admin",
    );
  });
});

describe("data pro tabulku konverzací", () => {
  beforeEach(async () => {
    await db().execute(sql`TRUNCATE conversations CASCADE`);
  });
  afterAll(closeDb);

  async function conversationWith(name: string, contents: string[]) {
    const conversation = await createConversation({
      name,
      email: `${name.toLowerCase()}@example.com`,
      website: null,
      service: null,
      budget: null,
      locale: "cs",
      ipHash: "hash",
    });
    for (const content of contents)
      await addMessage(conversation.id, "user", content);
    return conversation;
  }

  it("spočítá zprávy a seřadí konverzace podle poslední aktivity", async () => {
    const older = await conversationWith("Starší", [
      "Dobrý den",
      "Ještě dotaz",
    ]);
    const newer = await conversationWith("Novější", ["Ahoj"]);
    await setConversationStatus(older.id, "waiting_owner");

    let rows = await listConversationSummaries();
    expect(
      rows.map((row) => [row.conversation.name, row.messageCount]),
    ).toEqual([
      ["Novější", 1],
      ["Starší", 2],
    ]);
    expect(rows[1].conversation.status).toBe("waiting_owner");

    await addMessage(older.id, "owner_reply", "Dejte mu slevu.");
    rows = await listConversationSummaries();
    expect(rows[0].conversation.id).toBe(older.id);
    expect(rows[0].messageCount).toBe(3); // Internal owner messages count too.
    expect(rows[1].conversation.id).toBe(newer.id);
  });

  it("dodrží limit počtu řádků", async () => {
    for (const name of ["A", "B", "C"])
      await conversationWith(name, ["Zpráva"]);

    expect(await listConversationSummaries(2)).toHaveLength(2);
  });
});
