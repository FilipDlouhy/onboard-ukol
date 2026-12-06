import { describe, expect, it } from "vitest";
import { GET as czechLlms } from "@/app/llms.txt/route";
import { GET as localeLlms } from "@/app/[locale]/llms.txt/route";
import { samePageIn } from "@/lib/i18n";

describe("přepínač jazyka", () => {
  it("otevře stejnou stránku v druhém jazyce", () => {
    expect(samePageIn("en", "/")).toBe("/en");
    expect(samePageIn("cs", "/en")).toBe("/");
    expect(samePageIn("en", "/k/abc")).toBe("/en/k/abc");
    expect(samePageIn("cs", "/en/k/abc")).toBe("/k/abc");
    expect(samePageIn("en", "/embed")).toBe("/en/embed");
    // /english is not the English version of /glish.
    expect(samePageIn("en", "/english")).toBe("/en/english");
  });
});

describe("llms.txt", () => {
  it("je česky na /llms.txt a anglicky na /en/llms.txt, s odkazem na sebe navzájem", async () => {
    const czech = await czechLlms().text();
    const english = await (
      await localeLlms(new Request("http://test/en/llms.txt"), {
        params: Promise.resolve({ locale: "en" }),
      })
    ).text();

    expect(czech).toContain("## Časté otázky");
    expect(czech).toContain("/en/llms.txt");
    expect(english).toContain("## Frequently asked questions");
    expect(english).toContain("/en#contact");
    expect(english).not.toContain("## Časté otázky");
  });

  it("neznámý jazyk je 404", async () => {
    const response = await localeLlms(new Request("http://test/de/llms.txt"), {
      params: Promise.resolve({ locale: "de" }),
    });
    expect(response.status).toBe(404);
  });
});
