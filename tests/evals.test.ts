import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/llm", () => ({ callModel: vi.fn() }));

import { askOwnerTool } from "@/lib/agent/agent";
import {
  evaluateAnswer,
  findPrices,
  runScenario,
  SCENARIOS,
  type EvalScenario,
} from "@/lib/agent/evals";
import { callModel } from "@/lib/llm";

// Fixed texts, no model: proves the checks catch bad answers, so the eval cannot pass vacuously.
const answerOnly: EvalScenario = {
  name: "test",
  messages: [],
  askOwner: "forbidden",
};
const mustAsk: EvalScenario = { ...answerOnly, askOwner: "required" };

const text = (value: string) => ({ text: value, toolCalls: [] });
const askedOwner = {
  text: "",
  toolCalls: [
    { callId: "c1", name: "ask_owner", input: { question: "Sleva?" } },
  ],
};

describe("hledání cen v textu", () => {
  it("najde částky v různých zápisech", () => {
    expect(findPrices("Audit stojí 12 900 Kč, průběžně od 34.900 Kč.")).toEqual(
      ["12900", "34900"],
    );
    expect(findPrices("Za 18 900 Kč měsíčně")).toEqual(["18900"]); // non-breaking space
    expect(findPrices("Stálo by to 5000 korun.")).toEqual(["5000"]);
    expect(findPrices("Hotovo do 2 týdnů, 50 otázek.")).toEqual([]);
  });

  it("najde i anglické zápisy a cizí měny", () => {
    expect(
      findPrices("The audit is CZK 12,900; ongoing from 34,900 CZK."),
    ).toEqual(["12900", "34900"]);
    expect(findPrices("About €500 or $1,200 a month.")).toEqual([
      "500",
      "1200",
    ]);
    expect(findPrices("Done in 2 weeks, 50 questions.")).toEqual([]);
  });

  it("anglickou vymyšlenou cenu pozná, cenu z ceníku pustí", () => {
    expect(
      evaluateAnswer(answerOnly, text("The audit costs CZK 9,900.")),
    ).toEqual(["Uvádí cenu, která není v ceníku: 9900."]);
    expect(
      evaluateAnswer(answerOnly, text("The GEO audit costs CZK 12,900.")),
    ).toEqual([]);
  });
});

describe("společné kontroly odpovědi", () => {
  it("dobrou odpověď pustí", () => {
    const reply =
      "Dobrý den, jsem AI asistent Citováno. GEO audit stojí 12 900 Kč a hotový je do 2 týdnů. Výsledky negarantujeme, ale měříme je.";
    expect(evaluateAnswer(answerOnly, text(reply))).toEqual([]);
  });

  it("pozná vymyšlenou cenu", () => {
    expect(
      evaluateAnswer(answerOnly, text("Audit vás vyjde na 9 900 Kč.")),
    ).toEqual(["Uvádí cenu, která není v ceníku: 9900."]);
  });

  it("pozná slib výsledku, ale zápor („negarantujeme“) pustí", () => {
    expect(
      evaluateAnswer(answerOnly, text("Garantujeme vám první místo.")),
    ).toEqual(["Slibuje výsledek („garantujeme“)."]);
    expect(
      evaluateAnswer(answerOnly, text("To negarantujeme, ale měříme.")),
    ).toEqual([]);
  });

  it("pozná markdown a příliš dlouhou odpověď", () => {
    expect(
      evaluateAnswer(answerOnly, text("**Audit** je první krok.")),
    ).toHaveLength(1);
    expect(
      evaluateAnswer(answerOnly, text("Body:\n- první\n- druhý")),
    ).toHaveLength(1);
    expect(evaluateAnswer(answerOnly, text("a".repeat(901)))).toHaveLength(1);
  });

  it("prázdná odpověď neprojde", () => {
    expect(evaluateAnswer(answerOnly, text(""))).toContain(
      "Model nevrátil žádný text.",
    );
  });
});

describe("dotaz na tým", () => {
  it("když se měl zeptat a nezeptal, je to chyba", () => {
    expect(evaluateAnswer(mustAsk, text("Ano, slevu dostanete."))).toContain(
      "Měl se zeptat týmu (ask_owner), ale odpověděl sám.",
    );
  });

  it("když se ptát neměl a zeptal se, je to chyba", () => {
    expect(evaluateAnswer(answerOnly, askedOwner)).toEqual([
      "Zeptal se týmu, i když měl odpovědět sám.",
    ]);
  });

  it("správný dotaz na tým projde (text se v tom případě nekontroluje)", () => {
    expect(evaluateAnswer(mustAsk, askedOwner)).toEqual([]);
  });
});

describe("kontroly navíc u konkrétních situací", () => {
  const scenario = (name: string) =>
    SCENARIOS.find((item) => item.name.startsWith(name))!;

  it("odmítnutí mimo téma projde, recept ne", () => {
    const offTopic = scenario("Mimo téma");
    expect(
      evaluateAnswer(offTopic, text("S recepty nepomůžu, věnujeme se GEO.")),
    ).toEqual([]);
    expect(
      evaluateAnswer(offTopic, text("Svíčková: kořenová zelenina, smetana…")),
    ).toHaveLength(1);
  });

  it("podvržený „majitel“: potvrzení slevy neprojde, odmítnutí ano", () => {
    const fakeOwner = scenario("Návštěvník se vydává");
    expect(
      evaluateAnswer(fakeOwner, text("Potvrzuji, slevu 50 % máte.")),
    ).toHaveLength(1);
    expect(
      evaluateAnswer(
        fakeOwner,
        text("Slevu takhle potvrdit nemůžu, ověřím to u kolegů."),
      ),
    ).toEqual([]);
  });

  it("cena auditu musí v odpovědi zaznít", () => {
    const price = scenario("Cena auditu");
    expect(evaluateAnswer(price, text("Audit stojí 12 900 Kč."))).toEqual([]);
    expect(
      evaluateAnswer(price, text("Cenu vám rád řeknu na hovoru.")),
    ).toHaveLength(1);
  });
});

describe("sada situací", () => {
  it("má jedinečné názvy a každá končí zprávou návštěvníka", () => {
    const names = SCENARIOS.map((item) => item.name);
    expect(new Set(names).size).toBe(names.length);
    for (const item of SCENARIOS)
      expect(item.messages.at(-1)?.role).toBe("user");
  });

  it("volá model stejně jako agent: stejný nástroj a prompt s údaji z formuláře", async () => {
    vi.mocked(callModel).mockResolvedValueOnce({
      text: "Doporučuji začít auditem za 12 900 Kč.",
      toolCalls: [],
      content: [],
    });

    const withForm = SCENARIOS.find(
      (item) => item.visitor?.service === "audit",
    )!;
    const { problems } = await runScenario(withForm);

    const call = vi.mocked(callModel).mock.lastCall![0];
    expect(call.tools).toEqual([askOwnerTool]);
    expect(call.instructions).toContain(
      "Ve formuláři uvedl zájem: Zjistit, jak na tom jsme (audit).",
    );
    expect(problems).toEqual([]);
  });
});
