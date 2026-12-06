import { describe, expect, it } from "vitest";
import { toApiMessages } from "@/lib/llm";

// Claude rejects a system message that does not follow a user message, so placement matters.
describe("převod historie pro Claude", () => {
  it("interní poznámka po zprávě návštěvníka jde hned za ni", () => {
    expect(
      toApiMessages([
        { role: "user", content: "Dáte slevu?" },
        { role: "internal", content: "[INTERNÍ] Zeptal ses kolegů: Sleva?" },
        { role: "assistant", content: "Ověřím to u kolegů." },
      ]),
    ).toEqual([
      { role: "user", content: "Dáte slevu?" },
      { role: "system", content: "[INTERNÍ] Zeptal ses kolegů: Sleva?" },
      { role: "assistant", content: "Ověřím to u kolegů." },
    ]);
  });

  it("odpověď kolegů po odpovědi asistenta dostane zástupnou zprávu a poznámky se spojí", () => {
    const result = toApiMessages([
      { role: "user", content: "Dáte slevu?" },
      { role: "assistant", content: "Ověřím to u kolegů." },
      { role: "internal", content: "[INTERNÍ] Kolegové odpověděli: 10 %." },
      {
        role: "internal",
        content: "[INTERNÍ] Napiš teď návštěvníkovi zprávu.",
      },
    ]);
    expect(result.map((message) => message.role)).toEqual([
      "user",
      "assistant",
      "user",
      "system",
    ]);
    expect(result.at(-1)?.content).toBe(
      "[INTERNÍ] Kolegové odpověděli: 10 %.\n\n[INTERNÍ] Napiš teď návštěvníkovi zprávu.",
    );
  });

  it("poznámka, po které píše návštěvník, se přesune za jeho zprávu", () => {
    const result = toApiMessages([
      { role: "user", content: "Dáte slevu?" },
      { role: "assistant", content: "Ověřím to u kolegů." },
      { role: "internal", content: "[INTERNÍ] Kolegové odpověděli: 10 %." },
      { role: "user", content: "Tak co?" },
    ]);
    expect(result.map((message) => message.role)).toEqual([
      "user",
      "assistant",
      "user",
      "system",
    ]);
    expect(result[2]).toEqual({ role: "user", content: "Tak co?" });
  });
});
