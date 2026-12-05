# Rešerše: GEO (Generative Engine Optimization)

Podklad pro texty na landing page. Stav k prosinci 2026. Odkazy na zdroje jsou
v [`src/content/site.ts`](../src/content/site.ts) (pole `sources`) a v patičce webu.

## Co to je

GEO je práce na tom, aby značku zmiňovaly a citovaly AI nástroje, které lidem
odpovídají přímo (ChatGPT, Perplexity, Gemini, AI přehledy a Režim AI v Googlu,
Copilot, Claude, v Česku Seznam Asistent). Pojem zavedl akademický článek
Aggarwal a kol., _GEO: Generative Engine Optimization_ (KDD 2024, IIT Dillí a Princeton).

Používají se i názvy AEO (Answer Engine Optimization), LLMO, AI SEO. Jde o totéž.

## Čísla použitá na webu

| Tvrzení | Zdroj | Poznámka k důvěryhodnosti |
|---|---|---|
| ChatGPT má 900 mil. uživatelů týdně | OpenAI přes TechCrunch, únor 2026 | údaj firmy o sobě |
| 68 % hledání na Googlu v USA končí bez kliknutí | SparkToro, leden–duben 2026 | data z panelu uživatelů, USA |
| Podíl návštěv z AI vzrostl z 0,02 % na 0,32 % (16×) | SE Ranking, 101 574 webů | data komerčního nástroje; absolutně stále malé číslo |
| Citace, čísla a zdroje zvyšují viditelnost až o ~40 % | Aggarwal a kol., KDD 2024 | laboratorní studie z roku 2023, ne dnešní produkční systémy |
| Zmínky o značce korelují s viditelností víc než odkazy (0,664 vs. 0,218) | Ahrefs, 75 000 značek | korelace, ne příčina; data nástroje |
| S AI souhrnem lidé klikají zhruba dvakrát méně (8 % vs. 15 %) | Pew Research Center, 2025 | nezávislý výzkum |
| Doporučení AI se liší téměř s každým dotazem | SparkToro | důvod, proč nejde garantovat pozici |
| llms.txt nemá měřitelný vliv na citace | SE Ranking, ~300 000 domén | proto ho na webu neprodáváme jako zázrak |
| Seznam Asistent je otevřený všem přihlášeným | MediaGuru, květen 2026 | česká specifika |
| GEO nenahrazuje SEO | Google Search Central | oficiální stanovisko Googlu |

## Co jsem záměrně nepoužil

- Tvrzení „první v ČR“ a podobné superlativy. Nedají se doložit.
- Statistiku o podílu Čechů používajících AI, u které jsem nenašel spolehlivý primární zdroj.
- Sliby pozic nebo garancí. Podle dat výše je poctivě slíbit nejde.

## Co z rešerše plyne pro nabídku

1. **Měření je základ.** Odpovědi AI kolísají, takže jediný smysluplný ukazatel je podíl
   zmínek na opakovaně kladené sadě otázek.
2. **Obsah musí jít citovat.** Konkrétní tvrzení, čísla, zdroje, odpovědi na skutečné otázky.
3. **Rozhoduje i to, co je mimo web.** Zmínky v médiích, katalozích, recenzích.
4. **Technika je podmínka, ne výhoda.** Přístup pro AI roboty, obsah čitelný bez JavaScriptu,
   strukturovaná data.
5. **SEO zůstává.** AI čerpá ze stránek, které jsou dohledatelné.

## Ceny na českém trhu

Orientačně podle veřejných ceníků českých agentur: audity kolem 10–15 tisíc Kč,
průběžná spolupráce zhruba 10–22 tisíc Kč měsíčně. Ceník smyšlené agentury se drží v tomto pásmu.

## Jak web sám plní to, co radí

- každé číslo má zdroj (poznámky pod čarou),
- JSON-LD: Organization, Service s nabídkami, FAQPage,
- `robots.txt` výslovně povoluje roboty AI vyhledávačů,
- `/llms.txt` generovaný ze stejných dat jako stránka,
- obsah je v HTML ze serveru, bez JavaScriptu čitelný,
- FAQ odpovídá na otázky tak, jak je lidé kladou.
