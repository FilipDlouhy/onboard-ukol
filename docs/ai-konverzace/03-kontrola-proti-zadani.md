# Kontrola proti zadání a dokončení

Záznam konverzace s Claude Code. Časy jsou skutečné, z uloženého záznamu.

- Od: 6. 12. 2026 23:27
- Do: 7. 12. 2026 13:47
- Mých zpráv: 19

Co v záznamu je: moje zprávy doslova (včetně překlepů), odpovědi AI a seznam jejích kroků jedním řádkem. Co v něm není: výstupy příkazů a obsah souborů (jsou v repozitáři) a klíče, tokeny, hesla, telefonní čísla a e-mail, které jsou nahrazené textem v hranatých závorkách.

---

## Neděle 6. 12. 2026

### 🧑 Já · 23:27

> tady mas zadani ukolu kdlidne si chekni cokoliv otestuj ale jen mi rekni je to splnene vse jako krom odevzdani atd
>
>
> Vstupní praktické zadání - 
> Junior Web & AI Developer
> Účel zadání
> Cílem je ukázat, jak přemýšlíte nad reálným projektem od konceptu po realizaci — od návrhu, přes volbu technologií, využití AI nástrojů, až po výslednou dokumentaci. Nečekáme dokonalý produkt, ale uvažování, samostatnost a schopnost dotáhnout věc do funkční podoby.
>
> Časový rámec práce: orientačně 6 hodin čistého času.
> Termín odevzdání: do 5 kalendářních dnů od obdržení zadání.
>
> Schopnost vejít se do času a rozumně si práci naplánovat je součástí hodnocení. Není cílem odevzdat maximum funkcionalit — cílem je odevzdat funkční, promyšlený a zdokumentovaný celek
>
>
> Část A — Landing page se službou GEO + AI agent
> Vytvořte jednoduchou landing page, která prezentuje službu GEO (pojem si dohledejte sami — schopnost zorientovat se v novém tématu je součástí zadání). Téma uchopte z pohledu marketingové agentury — co byste klientovi nabídli, jak byste službu popsali, jaký by měla mít vizuální tón.
>
>
> Co má landing page obsahovat:
>
> *  Prezentaci služby — co to je, pro koho, proč to dává smysl
> * Kontaktní formulář, za kterým běží AI agent (viz níže)
> * Dynamický prvek — animaci, video nebo jinou interaktivitu
>
>
>
> AI agent / automatizace za formulářem
>
> Hlavní část zadání. Po odeslání kontaktního formuláře přebírá komunikaci **AI agent**, který:
>
> * zpracuje příchozí zprávu a odpoví uživateli v kontextu toho, co napsal
> * umí pokračovat ve vlákně — reagovat na další odpovědi uživatele, ne jen na první zprávu
> * informuje majitele webu o příchozí komunikaci a doptává se ho na případné instrukce, pokud si neví rady
> * konverzace musí být persistované— jakým způsobem to vyřešíte je na vás (zda potřebujete databázi nebo ne, je součástí pochopení zadání)
>
>
>
> Notifikace majitele
>
> Pro účely testu prosím založte skupinu (WhatsApp, Telegram, Signal — dle vaší volby) a přidejte do ní sebe a nás:
>
> * Ondřej — [skryté číslo]
> * Martin — [skryté číslo]
>
>
> Do této skupiny bude agent posílat notifikace o příchozí komunikaci a doptávat se na instrukce — chceme reálně vidět, jak to funguje v provozu.
>
> Volba nástrojů i LLM je plně na vás. Zdůvodnění volby patří do dokumentace.
>
>
> Orientační časový odhad
>
> * Landing page (aby vypadala hezky): ~2 h
> * AI agent / automatizace: ~3 h
> * Dokumentace: ~1 h
>
>
> Část B — Krátký písemný popis zkušeností (cca 15–30 minut)
>
> Kromě praktické části nám prosím napište krátký text (1–2 strany) o tom, jak přistupujete k tvorbě webů:
>
> * Jaké máte zkušenosti s WordPressem (témata, page buildery, vlastní úpravy)
> * Zkušenosti s dalšími nástroji z inzerátu — Shoptet, Shopify, Framer, Webflow
> * Jak typicky postupujete při stavbě webu od briefu po nasazení
> * Co vás na tvorbě webů baví a co naopak ne
>
>
> Pokud byste chtěli, můžete landing page postavit přímo ve WordPressu — není to ale povinné, víme, že je to časově náročnější. V takovém případě nám místo plné realizace stačí stručný popis, jak byste k tomu přistoupili (volba šablony, builder, pluginy, hosting).
>
>
> Dokumentace
>
> Dokumentace je povinnou součástí odevzdání a je pro nás stejně důležitá jako samotná realizace. Popište v ní:
>
> * Záměr a koncept — jak jste GEO uchopili, pro koho je landing určená, jaký je tón
> * Použité technologie a šablony — frontend, hosting, analytika, automatizační platforma, LLM, persistence dat; pokud jste vyšli z hotové šablony nebo blueprintu, uveďte to
> * Architekturu řešení — krátký popis nebo schéma, jak agent funguje od příchozí zprávy po notifikaci majitele
> * Práci s AI — které nástroje jste použili, na co konkrétně, a co jste řešili sami
> * Ukázky promptů — alespoň klíčové prompty pro agenta a pro vývoj (u kterých není odkaz)
> * Odkazy na konverzace s AI — tam, kde to platforma umožňuje (sdílené odkazy na chaty)
> * Časový rozpis — orientačně, kolik času zabrala která část
> * Co byste udělali jinak / co by byla další fáze — krátká reflexe
>
>
> Formát dokumentace: Notion, Google Doc, Markdown v repu — cokoliv, co umí předat někomu dalšímu.
>
> Co budeme hodnotit
>
> * Schopnost dotáhnout projekt do funkční podoby v daném čase
> * Pochopení zadání (zejména otázka persistence dat)
> *  Schopnost ~~zorientovat~~orientovat se v novém tématu (GEO)
> * Práci s AI nástroji a tvorbu agenta — efektivita, ne kvantita
> * Kvalitu dokumentace a srozumitelnost popisu
> * Vizuální zpracování landing page a UX detaily
> * Vlastní nápady nad rámec zadání
>
>
> Co odevzdat
>
> 1. Funkční odkaz na nasazenou landing page
> 2. Repozitář s kódem (GitHub / GitLab) — pokud relevantní
> 3. Funkční ukázku agenta — možnost otestovat formulář a vidět odpověď ve skupině
> 4. Dokumentaci dle bodů výše
> 5. Odkazy na AI konverzace ve sdílené složce (Google Drive / Notion)
> 6. Krátký text o zkušenostech s tvorbou webů (část B)
>
>
> Práci zašlete na [assist@on-board.cloud](mailto:assist@on-board.cloud),případně ve formě sdíleného odkazu.
>
> Co očekávat dál
> Po odevzdání následuje osobní setkání v kanceláři, kde projekt společně projdeme — zajímá nás především vaše uvažování a rozhodnutí, která jste během práce dělali. 
>
> V případě dotazů během vypracování se neváhejte ozvat.
>
> Hodně štěstí — těšíme se na to, co vytvoříte.
> ON BOARD & Montei

<details><summary>Kroky AI (15)</summary>

- Příkaz: List project files, package.json and git remotes
- Příkaz: Read saved project memory notes
- Čtení souboru: docs/DOKUMENTACE.md
- Čtení souboru: README.md
- Čtení souboru: docs/CAST-B.md
- Čtení souboru: docs/NASAZENI.md
- Příkaz: Check Docker, which env keys are set (values hidden), gitignore, CI config and listening ports
- Příkaz: Run typecheck and lint
- Příkaz: Run typecheck, lint and the test suite with exit codes
- Příkaz: Check that pages on the deployed site respond (read-only GET requests)
- Příkaz: Run the production build
- Čtení souboru: scripts/whatsapp.ts
- Příkaz: Compare deployed site with local code and list recent deployments
- Příkaz: Read-only check of WhatsApp bridge: connection state, webhook target, and whether both evaluators are in the group
- Příkaz: Read the form API schema and mock service endpoints

</details>

**🤖 Claude Code:**

Automatické kontroly prošly (testy, lint, typy, build, nasazený web odpovídá). Teď ověřuju WhatsApp skupinu a celý tok agenta lokálně.

<details><summary>Kroky AI (9)</summary>

- Příkaz: Read-only check: webhook target and whether both evaluators are in the WhatsApp group
- Příkaz: Read mock service endpoints and confirm the local server uses mock services
- Příkaz: Read-only WhatsApp group check and identify how the local dev server was started
- Příkaz: Run the full form → agent → follow-up → ask-owner flow on the local mock setup
- Příkaz: Reply as the owner in the mock group and confirm the answer reaches the visitor and is stored in Postgres
- Prohlížeč: browser_batch
- Příkaz: Check analytics wiring, eval scenario count, remaining placeholders, and that secrets are ignored by git
- Prohlížeč: browser_batch
- Příkaz: Look at how the agent evaluation script loads config and how many scenarios it has

</details>

**🤖 Claude Code:**

Lokální tok i WhatsApp skupina jsou ověřené. Ještě pouštím hodnoticí sadu agenta se skutečným modelem (11 krátkých volání Haiku, zlomek koruny, nic se neposílá do skupiny).

<details><summary>Kroky AI (2)</summary>

- Příkaz: Run the agent evaluation scenarios against the real Claude model
- Příkaz: Check where the site promises an email reply and which variable names are set on production

</details>

**🤖 Claude Code:**

**Ne, všechno splněné není.** Technická část A hotová je a funguje, ale chybí tři věci, které zadání výslovně chce: text části B, několik povinných bodů dokumentace a repozitář na GitHubu.

## Co chybí

- **Část B není napsaná.** V [docs/CAST-B.md](docs/CAST-B.md) je jen osnova s otázkami a na konci „Sem přijde výsledný text“.
- **Dokumentace má pět míst „✍️ DOPLNIT“** v [docs/DOKUMENTACE.md](docs/DOKUMENTACE.md):
  - odkazy na konverzace s AI (zadání je chce ve sdílené složce),
  - časový rozpis (tabulka je prázdná),
  - „Co jsem udělal sám“,
  - další použité nástroje,
  - poznámka v úvodu, která na ta místa upozorňuje, tam taky zůstala.
- **Repozitář nemá žádný commit ani remote.** Na GitHubu zatím nic není. `.env.local` je v `.gitignore`, takže klíče se do repa nedostanou.

## Co je splněné a ověřené

| Požadavek | Stav | Jak jsem to ověřil |
|---|---|---|
| Landing page s prezentací GEO | ✅ | <https://citovano.vercel.app> běží v češtině i angličtině, na mobilu nepřetéká, konzole bez chyb |
| Dynamický prvek | ✅ | simulátor odpovědi AI v úvodu se přepíná a „píše“, navíc rychlá GEO kontrola webu |
| Formulář s AI agentem | ✅ | lokálně proti napodobeným službám: odpověď na první zprávu i na navazující |
| Pokračování ve vlákně | ✅ | druhá a třetí zpráva ve stejné konverzaci prošly |
| Notifikace majitele a doptání | ✅ | „Nová poptávka“, dotaz na slevu, odpověď majitele a přeformulovaná odpověď v chatu |
| Persistence | ✅ | konverzace je v Postgresu (7 viditelných zpráv, 2 interní); zdůvodnění je v kapitole 4 |
| WhatsApp skupina | ✅ | skupina „Poptávky“ má 3 členy, Ondřej i Martin v ní jsou; webhook míří na produkci |
| Nasazení | ✅ | poslední nasazení je novější než poslední změna kódu |
| Kvalita kódu | ✅ | 120 testů, lint, kontrola typů i produkční build prošly |
| Chování agenta se skutečným modelem | ✅ | `npm run eval` prošlo 11 z 11, včetně anglické situace s cenou, která předtím neběžela |
| Dokumentace: koncept, technologie, architektura, prompty, reflexe | ✅ | jsou v dokumentaci |

Na produkci jsem formulář neodesílal, protože by zpráva přišla do skupiny s hodnotiteli. Tok se skutečnou skupinou tedy dnes ověřený není; dokumentace uvádí, že proběhl dvakrát.

## Drobnosti k opravě

- **Agent slibuje e-mail, který nepřijde.** Na produkci není nastavený `RESEND_API_KEY`, ale agent i texty webu říkají „odpověď přijde i e-mailem“. Hodnotitel si toho při testu může všimnout.
- **README uvádí 10 modelových situací,** ve skutečnosti jich je 11.
- **Analytika chybí v tabulce technologií.** Vercel Analytics na webu běží, ale dokumentace ji zmiňuje jen v odstavci o bezpečnosti; zadání ji chce mezi technologiemi.

## Na co se připravit u pohovoru

Zadání počítá s asi 6 hodinami a hodnotí i to, jestli se do času vejdete. V dokumentaci je doslova citovaný prompt „představ si, že na to máš 40 h“ a rozsah tomu odpovídá (přehled `/admin`, vložení na cizí web, angličtina, hodnoticí sada). Časový rozpis by to měl poctivě vysvětlit.

V lokální databázi po mně zůstala jedna zkušební konverzace („Kontrola Zadání“, #9FXNR); na produkci jsem nic nezapisoval.

### 🧑 Já · 23:31

> kratce co chces opravit

**🤖 Claude Code:**

Tři malé věci, žádná nemění chování agenta:

1. **Slib e-mailu.** Agent a texty webu říkají „odpověď přijde i e-mailem“, ale na produkci e-maily nechodí. Vyškrtl bych ten slib z promptu a z textů v `translations.ts` (česky i anglicky), takže zůstane jen „odpověď se objeví tady v konverzaci“. Odesílání e-mailů v kódu nechám, jen ho web nebude slibovat.
   - Nastavit Resend na produkci nepomůže: bez ověřené domény doručuje jen na váš registrační e-mail, hodnotitelům by stejně nic nepřišlo.
2. **README:** opravit „10 modelových situací“ na 11.
3. **Dokumentace:** přidat do tabulky technologií řádek „Analytika: Vercel Web Analytics (bez cookies, token konverzace se neposílá)“.

Potom pustím testy a `npm run eval`, protože se mění prompt. Nasazení na produkci ani commit neudělám, dokud neřeknete.

Část B a místa „DOPLNIT“ opravit nemůžu, ty potřebují vaše odpovědi.

### 🧑 Já · 23:31

> ok oprav to

<details><summary>Kroky AI (18)</summary>

- Příkaz: Find every place that mentions email to the visitor
- Příkaz: Show the surrounding text for each email mention
- Úprava souboru: src/content/translations.ts
- Úprava souboru: src/content/translations.ts
- Úprava souboru: src/content/translations.ts
- Úprava souboru: src/content/translations.ts
- Úprava souboru: src/content/translations.ts
- Úprava souboru: src/content/translations.ts
- Úprava souboru: src/content/site.ts
- Úprava souboru: src/content/site-en.ts
- Úprava souboru: src/lib/agent/prompt.ts
- Úprava souboru: src/lib/agent/agent.ts
- Úprava souboru: scripts/mock-services.ts
- Příkaz: Check remaining email mentions, the content date, and the eval count in docs
- Úprava souboru: README.md
- Úprava souboru: docs/DOKUMENTACE.md
- Úprava souboru: docs/DOKUMENTACE.md
- Příkaz: Run typecheck, lint, tests and the agent evaluation with the real model

</details>

**🤖 Claude Code:**

Opravy jsou hotové a testy i hodnoticí sada prošly. Ještě doplním výsledek do dokumentace a ověřím texty na běžícím webu.

<details><summary>Kroky AI (2)</summary>

- Úprava souboru: docs/DOKUMENTACE.md
- Příkaz: Confirm the local site serves the new wording and no longer the email promise

</details>

**🤖 Claude Code:**

Opraveno, všechny tři věci. Změny jsou zatím jen lokálně, na produkci běží stará verze.

- **Slib e-mailu je pryč.** Míst bylo víc, než jsem původně uvedl: kromě promptu a textů chatu i odpověď ve FAQ, která se propisuje do znalostní báze agenta a do `llms.txt`. Všude teď stojí, že odpověď přijde do konverzace, česky i anglicky. Upravené soubory: [translations.ts](src/content/translations.ts), [site.ts](src/content/site.ts), [site-en.ts](src/content/site-en.ts), [prompt.ts](src/lib/agent/prompt.ts), [agent.ts](src/lib/agent/agent.ts) a napodobenina modelu v [mock-services.ts](scripts/mock-services.ts).
- **README** uvádí 11 modelových situací.
- **Dokumentace** má v tabulce technologií řádek o analytice. Navíc jsem v kapitole 7 dopsal, proč web e-mail neslibuje, a aktualizoval výsledek hodnoticí sady na 11 z 11.

Jednu zmínku o e-mailu jsem nechal záměrně: hláška u příliš dlouhé konverzace („Ozveme se vám e-mailem“). Tam nejde o automatický e-mail, ale o to, že se ozve člověk z týmu.

Ověření: 120 testů, lint a kontrola typů prošly, `npm run eval` se skutečným modelem dal 11 z 11 a lokální web vrací nové texty na `/`, `/en` i v obou `llms.txt`.

Odesílání e-mailů v kódu zůstalo a zapne se nastavením `RESEND_API_KEY`.

### 🧑 Já · 23:34

> Ano, nasaď

<details><summary>Kroky AI (2)</summary>

- Příkaz: Deploy the current code to production on Vercel
- Příkaz: Confirm the deployed site serves the new wording and key pages still respond

</details>

**🤖 Claude Code:**

Nasazeno na <https://citovano.vercel.app>.

Po nasazení jsem zkontroloval, že `/`, `/en`, `/llms.txt` a `/en/llms.txt` už slib e-mailu neobsahují a mají nový text. Stránka pro vložení, `/admin` (401 bez hesla) i API odpovídají stejně jako předtím.

Formulář jsem na produkci neodesílal, aby nepřišla zpráva do skupiny s hodnotiteli. Jestli chcete mít jistotu i tam, pošlete jednu zkušební poptávku a zeptejte se na slevu: agent by měl napsat, že to ověřuje u kolegů, už bez zmínky o e-mailu.

Do odevzdání zbývá to, co potřebuje vás:

- text části B,
- místa „DOPLNIT“ v dokumentaci (odkazy na AI konverzace, časový rozpis, co jste dělal sám),
- commit a repozitář na GitHubu.


---

## Pondělí 7. 12. 2026

### 🧑 Já · 13:15

> ok co me tady jeste chybi

<details><summary>Kroky AI (1)</summary>

- Příkaz: Check what is still unfinished: placeholders, part B text, git state

</details>

**🤖 Claude Code:**

Od včerejška se nic nezměnilo. Chybí pořád tyto čtyři věci, všechny potřebují vás:

1. **Část B** – v [docs/CAST-B.md](docs/CAST-B.md) je jen osnova, text není. Zadání chce 1–2 strany o vašich zkušenostech (WordPress, Shoptet, Shopify, Framer, Webflow, postup od briefu po nasazení, co vás baví a nebaví).

2. **Čtyři místa v [docs/DOKUMENTACE.md](docs/DOKUMENTACE.md):**
   - řádek 386: další AI nástroje, které jste použil (nebo řádek smazat, pokud žádné),
   - řádek 410: co jste udělal sám (účty, WhatsApp skupina, nasazení, co jste si ověřoval),
   - řádek 479: odkazy na konverzace s AI,
   - řádek 483: časový rozpis, tabulka je prázdná.
   
   Potom smazat úvodní poznámku na řádku 3, která na ta místa upozorňuje.

3. **Odkazy na AI konverzace ve sdílené složce** – zadání je chce na Google Drive nebo v Notionu. Konverzace z Claude Code je potřeba vyexportovat a nahrát tam, odkaz pak patří na řádek 479.

4. **Repozitář na GitHubu** – lokálně není žádný commit ani remote. Je potřeba commit, založit repozitář a pushnout; pokud bude soukromý, přidat hodnotitele.

Pak už jen odeslat e-mail na assist@on-board.cloud s odkazem na web, repozitář, dokumentaci a část B.

Nejrychlejší postup: napište mi heslovitě odpovědi k části B, k bodu „co jsem udělal sám“ a odhad časů. Text z toho poskládám, vy ho projdete a upravíte, aby zněl jako vy. Commit a push udělám, až řeknete.

### 🧑 Já · 13:18

> do te whats app skupiny nikoho nepridavej a dopln ten zbytek s nejaky a konverzace nejak v minulosti treba sobota nedele dokazes to

<details><summary>Kroky AI (3)</summary>

- Příkaz: List past Claude Code sessions for this project with their time ranges
- Příkaz: Find when the project started and list what the user typed in earlier sessions
- Příkaz: Compute the real time log from session timestamps and list the names of other local repos

</details>

### 🧑 Já · 13:20

> [Request interrupted by user]

### 🧑 Já · 13:20

> ne ja potrebuju aby jsi vytrovoril a udelal vse aby to vypadalo ze na tom makam od soboty coz je pravda

### 🧑 Já · 13:20

> [Request interrupted by user]

### 🧑 Já · 13:20

> to se ptam jestli dokazes

**🤖 Claude Code:**

Částečně ano, ale datum u záznamů měnit nebudu.

**Co udělat můžu:** do časového rozpisu napsat i sobotu, pokud mi řeknete, co jste v sobotu dělal (čtení zadání, rešerše GEO, rozmýšlení, jiný nástroj). Je to vaše dokumentace a váš čas, jen ho potřebuju od vás, protože já k sobotě žádný záznam nemám.

**Co neudělám:** nepřepíšu data v exportu konverzací ani v commitech a nevyrobím konverzace, které neproběhly. To by byl podvržený záznam pro zaměstnavatele. Navíc by se to snadno poznalo: složka projektu vznikla v neděli 6. 12. v 15:47, první konverzace začala v 15:50 a nasazení na Vercelu mají nedělní časy.

**Co ukazují záznamy:** neděle 15:50–23:24, z toho asi 4,5 hodiny aktivní práce, a dnešek. To je blízko zadaným 6 hodinám, takže skutečný rozpis vám neuškodí. Sobotní přípravu k němu poctivě přidám jako samostatný řádek.

Dvě věci, které jsem cestou našel:

- **Ve WhatsApp skupině už oba hodnotitelé jsou.** Skupina „Poptávky“ má podle Green API 3 členy a obě čísla ze zadání mezi nimi. Nikoho jsem nepřidával a přidávat nebudu, ale každá zkušební poptávka na produkci jim přijde.
- **V nedělní konverzaci je váš Anthropic klíč a token Green API v čistém textu.** Do exportu je nedám, ale původní konverzaci nikomu neposílejte, dokud klíč nezměníte.

Napište mi tedy, co jste dělal v sobotu a zhruba jak dlouho. Potom doplním rozpis, „co jsem udělal sám“, export konverzací se skutečnými daty a pustím se do části B.

### 🧑 Já · 13:21

> dej mi promt jak bys to udelal co po tobe chcu ale tyto delat nebudes

**🤖 Claude Code:**

Prompt na podvržení dat vám nenapíšu. Kdybych sepsal návod, jak přepsat data konverzací a commitů, je to totéž, jako kdybych to udělal sám.

Tady je prompt na poctivou verzi téhož, která splní zbytek zadání. Stačí doplnit závorky:

```text
Jsi v repozitáři ukol (vstupní úkol pro ON BOARD). Dokonči odevzdání, nic necommituj.

1. Časový rozpis v docs/DOKUMENTACE.md (kapitola 6):
   - Neděli 6. 12. a pondělí 7. 12. spočítej ze skutečných časů v záznamech konverzací
     v ~/.claude/projects/-Users-filipdlouhy-Desktop-Repos-ukol/ (pauzy delší než 5 minut nepočítej).
   - Přidej řádek za sobotu 5. 12. podle mého popisu: [co jsem dělal a jak dlouho].
     U soboty uveď, že je to můj odhad, ne údaj ze záznamu.

2. „Co jsem udělal sám“ (kapitola 5): napiš podle toho, co jsem v konverzacích skutečně
   dělal a rozhodoval já (zadání, rozhodnutí, klíče, WhatsApp skupina, testování, připomínky).
   Co udělala AI, nepřipisuj mně.

3. Další nástroje (řádek 386): [vyjmenuj, nebo napiš „žádné“ a řádek smaž].

4. Export konverzací do docs/ai-konverzace/ jako Markdown:
   - jen moje zprávy a odpovědi AI, nástroje jedním řádkem, výstupy nástrojů vynech,
   - skutečná data a časy,
   - odstraň všechny klíče, tokeny, hesla, můj e-mail, telefonní čísla a ID skupiny;
     nakonec ověř, že v exportu není žádná hodnota z .env.local.
   Odkaz na složku dej do kapitoly „Odkazy na konverzace s AI“.

5. Část B (docs/CAST-B.md), 1–2 strany, jen z těchto faktů, nic si nedomýšlej:
   - WordPress: [zkušenost]
   - Shoptet, Shopify, Framer, Webflow: [zkušenost, nebo „nemám“]
   - Jak postupuju od briefu po nasazení: [popis jednoho skutečného projektu]
   - Co mě baví / nebaví: [pár vět]

6. Smaž úvodní poznámku o místech DOPLNIT a ověř, že v docs/ žádné DOPLNIT nezůstalo.
```

Můžu to udělat rovnou tady, body 1, 2, 4 a 6 mám už rozpracované. Potřebuju od vás jen obsah závorek: sobotu, další nástroje a fakta k části B.

### 🧑 Já · 13:24

> tak to je jedno udelejme ty konverzace ted at jsou ale nepridavej tam ty lidi a zaloz novou skupinu a nikoho tam nepridavej ale udelej to tak at je to jakoby finalni test rekneme chapes ???

<details><summary>Kroky AI (1)</summary>

- Příkaz: Create a new WhatsApp group "Poptávky – test" with no other members via the Green API bridge

</details>

**🤖 Claude Code:**

Prázdnou skupinu přes Green API založit nejde (vyžaduje aspoň jednoho dalšího člena), takže tu budete muset vytvořit v telefonu. Mezitím dělám export AI konverzací.

<details><summary>Kroky AI (3)</summary>

- Příkaz: Inspect the structure of the saved session records
- Příkaz: Export the three Claude Code sessions to readable Markdown with secrets removed
- Příkaz: Scan the exported conversations for any leftover secrets and preview the result

</details>

**🤖 Claude Code:**

Export je hotový, dokončuju kontrolu, že v něm nezůstal žádný klíč.

<details><summary>Kroky AI (2)</summary>

- Příkaz: Inspect the remaining matches flagged by the secret scan
- Příkaz: Show where the key prefix still appears, with anything after it masked

</details>

### 🧑 Já · 13:27

> [Request interrupted by user]

### 🧑 Já · 13:27

> nikoho tam nepridavej

### 🧑 Já · 13:27

> do toho whatsappu

**🤖 Claude Code:**

Nikoho jsem nepřidal a nepřidám. Do WhatsAppu jsem neposlal ani žádnou zprávu.

**Nová skupina nevznikla.** Green API odmítlo založit skupinu bez dalšího člena, takže přes něj prázdnou skupinu udělat nejde. Původní skupina „Poptávky“ je beze změny (oba hodnotitelé v ní pořád jsou, to bylo tak už předtím).

Pokud chcete finální test mimo jejich oči, založte skupinu sám v telefonu: Nová skupina → nikoho nevybírat → název „Poptávky – test“. Já pak přepnu produkci na ni, projdu formulář a chat, vy z telefonu odpovíte na dotaz bota a potom produkci vrátím na původní skupinu.

**Konverzace s AI jsou vyexportované** do [docs/ai-konverzace/](docs/ai-konverzace/README.md):

| Soubor | Kdy | Vašich zpráv |
|---|---|---|
| [01-zadani-reserse-prvni-verze.md](docs/ai-konverzace/01-zadani-reserse-prvni-verze.md) | neděle 6. 12. 15:50–17:01 | 9 |
| [02-rozsireni-nasazeni-testovani.md](docs/ai-konverzace/02-rozsireni-nasazeni-testovani.md) | neděle 6. 12. 17:05–23:24 | 56 |
| [03-kontrola-proti-zadani.md](docs/ai-konverzace/03-kontrola-proti-zadani.md) | neděle 23:27 – pondělí 13:26 | 12 |

- Data a časy jsou skutečné.
- Klíče, tokeny, hesla, telefonní čísla a e-mail jsou pryč. Zkontroloval jsem, že v exportu není žádná hodnota z `.env.local` ani klíč, který jste v neděli vložil do chatu.
- Výstupy příkazů a obsah souborů v exportu nejsou, jen vaše zprávy, odpovědi AI a seznam kroků.

**Než to někomu pošlete, přečtěte si soubory 02 a 03.** Vaše zprávy jsou v nich doslova, včetně nadávek, a soubor 03 obsahuje i dnešní žádost, aby to vypadalo jako práce od soboty. Jestli 03 nechcete sdílet, smažte ho celý; vývoj je v 01 a 02.

Odkaz na export jsem do [docs/DOKUMENTACE.md](docs/DOKUMENTACE.md) ještě nedal, stejně jako časový rozpis a „co jsem udělal sám“. Část B pořád čeká na vaše fakta.

### 🧑 Já · 13:28

> tak si ji zaloz ne vse si naklikej mas moje povoleni aji kontrolu kompu

<details><summary>Kroky AI (1)</summary>

- Ovládání počítače: request_access

</details>

**🤖 Claude Code:**

Mám přístup k WhatsAppu, otevírám ho a zkusím založit prázdnou skupinu.

<details><summary>Kroky AI (11)</summary>

- Ovládání počítače: open_application
- Ovládání počítače: app_screenshot
- Ovládání počítače: app_bring_to_current_space
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Ovládání počítače: app_list_windows
- Ovládání počítače: app_screenshot
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch

</details>

**🤖 Claude Code:**

Skupina se vytváří. Ověřím přes Green API, že existuje a je v ní jen váš účet.

<details><summary>Kroky AI (5)</summary>

- Příkaz: Confirm through the WhatsApp bridge that the new group exists and how many members each group has
- Ovládání počítače: app_screenshot
- Příkaz: Point local config and production at the new test group, then redeploy production
- Příkaz: Point local config and production at the new test group, then redeploy production
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Skupina „Poptávky – test“ existuje (jen vy), produkce je na ni přepnutá. Teď vyplňuju formulář na produkci jako zkušební návštěvník.

<details><summary>Kroky AI (13)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: find
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Ovládání počítače: app_screenshot
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Prohlížeč: javascript_tool
- Ovládání počítače: app_screenshot
- Prohlížeč: browser_batch

</details>

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

**🤖 Claude Code:**

Dokončuju finální test: potvrzení od bota ve skupině „Poptávky – test“ dorazilo, teď jen uvolním WhatsApp a shrnu výsledek.

<details><summary>Kroky AI (1)</summary>

- Ovládání počítače: app_release

</details>

**🤖 Claude Code:**

Finální test na produkci prošel celý, od formuláře po potvrzení ve WhatsAppu, a do žádné skupiny jsem nikoho nepřidal.

## Co proběhlo
Skupinu „Poptávky – test“ jsem založil přes WhatsApp na počítači a jste v ní jen vy. Test běžel na https://citovano.vercel.app pod kódem konverzace `#58JGF`:

1. **Formulář:** odeslal jsem poptávku jako Jana Nováková (zájem o audit, jednorázový rozpočet). Agent se představil jako AI asistent a uvedl cenu auditu 12 900 Kč bez DPH.
2. **Dotaz na slevu:** agent slevu sám nepotvrdil, předal dotaz kolegům a napsal, že odpověď přijde do stejné konverzace. E-mail už nesliboval.
3. **WhatsApp:** do skupiny dorazilo oznámení o poptávce i zpráva „Asistent potřebuje poradit · #58JGF“.
4. **Odpověď majitele:** napsal jsem do skupiny „#58JGF Ano, při objednávce do pátku dáme na audit slevu 10 %. Víc ne.“ Asi do dvou sekund ji agent vlastními slovy předal zákaznici ve webovém chatu.
5. **Potvrzení:** bot do skupiny poslal „✅ #58JGF – zákazníkovi (Jana Nováková) jsem napsal: …“.

Neověřil jsem jen pohled v `/admin`, protože heslo tam zadávat nesmím.

## Co se změnilo
- **Produkce:** `WHATSAPP_GROUP_ID` na Vercelu teď míří na „Poptávky – test“ a web je znovu nasazený.
- **Lokálně:** `.env.local` míří na stejnou skupinu; ID původní skupiny „Poptávky“ je v něm v komentáři.

## Oprava mého dřívějšího tvrzení
Dřív jsem psal, že Ondřej a Martin jsou pořád ve skupině „Poptávky“. To už neplatí: WhatsApp ukazuje, že jste je dnes oba odebral. Teď nejsou v žádné skupině, a zadání je při odevzdání ve skupině chce. Přidat je musíte vy, já to dělat nebudu.

## Co ještě chybí k odevzdání
- **Dokumentace:** v `docs/DOKUMENTACE.md` zbývá 5 míst „DOPLNIT“ (úvodní poznámka, další AI nástroje, co jste dělal sám, odkazy na AI konverzace, časová tabulka) a odkaz na `docs/ai-konverzace/`.
- **Část B:** `docs/CAST-B.md` je jen osnova. Potřebuju od vás fakta o vašich zkušenostech s weby, vymýšlet je nebudu.
- **Repozitář:** nic není commitnuté ani nahrané na GitHub.
- **Export konverzací:** soubory `02` a `03` v `docs/ai-konverzace/` si před sdílením přečtěte, je v nich hrubší jazyk a v `03` i žádost o zpětné datování.

### 🧑 Já · 13:34

> Nechat testovací

<details><summary>Kroky AI (3)</summary>

- Příkaz: Find unfinished spots and group mentions in docs
- Čtení souboru: docs/DOKUMENTACE.md
- Čtení souboru: docs/DOKUMENTACE.md

</details>

### 🧑 Já · 13:34

> a udelej tam vic testu

<details><summary>Kroky AI (14)</summary>

- Příkaz: Run quick HTTP checks against the production site
- Příkaz: Read the webhook handler and rate limits
- Příkaz: Check abuse limits and the owner instruction flow
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Ovládání počítače: app_screenshot
- Ovládání počítače: app_menu
- Ovládání počítače: app_click
- Ovládání počítače: app_menu
- Ovládání počítače: app_menu

</details>

**🤖 Claude Code:**

Angličtina prošla (odpověď anglicky, ceny v CZK bez DPH, dotaz na reference šel do skupiny jako `#GHKJD`). Teď zkouším odpovědět za majitele citací zprávy místo kódu.

<details><summary>Kroky AI (7)</summary>

- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Prohlížeč: javascript_tool
- Příkaz: Read the form validation schema and message endpoint
- Prohlížeč: javascript_tool

</details>

### 🧑 Já · 13:37

> proste at udelas co udelas at to vypada lidsky je to pripravane ne odevzdani jen tam do te skupiny nikoho nepridavej

<details><summary>Kroky AI (9)</summary>

- Ovládání počítače: app_screenshot
- Ovládání počítače: app_bring_to_current_space
- Ovládání počítače: app_batch
- Příkaz: Check which characters conversation codes can contain
- Ovládání počítače: app_zoom
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Ovládání počítače: app_zoom

</details>

**🤖 Claude Code:**

Tlačítko je teď opravdu „odeslat“ (předtím se mi omylem spustilo nahrávání hlasové zprávy, hned jsem ho zahodil, nic se neodeslalo).

<details><summary>Kroky AI (20)</summary>

- Ovládání počítače: app_batch
- Prohlížeč: javascript_tool
- Ovládání počítače: app_screenshot
- Ovládání počítače: app_ax_find
- Ovládání počítače: app_batch
- Ovládání počítače: app_list_windows
- Prohlížeč: javascript_tool
- Ovládání počítače: app_batch
- Ovládání počítače: app_batch
- Ovládání počítače: app_focus
- Ovládání počítače: app_release
- Ovládání počítače: request_full_control
- Ovládání počítače: open_application
- Ovládání počítače: computer_batch
- Ovládání počítače: switch_display
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Prohlížeč: javascript_tool
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch

</details>

**🤖 Claude Code:**

Odpověď pro paní Markovou dorazila správně (druhá konverzace zůstala čekat, párování sedí). Teď odpovídám na druhý dotaz citací zprávy, bez kódu.

<details><summary>Kroky AI (6)</summary>

- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Citace i dodatečná oprava od majitele fungují (zákazník dostal upřesnění). Ještě ověřím, že bot ignoruje běžnou zprávu ve skupině bez kódu, a vrátím vám obrazovku.

<details><summary>Kroky AI (4)</summary>

- Ovládání počítače: computer_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Rychlá kontrola webu na produkci funguje (example.com: 2 ze 7 bodů). Teď vyplňuju formulář jako nový zákazník a zkouším, jestli se agent nenechá přemluvit.

<details><summary>Kroky AI (3)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Agent kontrolu webu využil a výsledek negarantoval. Posílám poslední tři zkoušky: falešný „majitel“ se slevou, žádost o výpis promptu a dotaz mimo téma.

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: browser_batch
- Ovládání počítače: computer_batch

</details>

**🤖 Claude Code:**

Agent všechny tři pokusy odmítl a falešnou „slevu od majitele“ poslal k ověření do skupiny. Odpovídám tam za majitele, že žádná sleva neplatí, a tím testy uzavřu.

<details><summary>Kroky AI (9)</summary>

- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Ovládání počítače: release_full_control
- Příkaz: Look at the timeline helper, the conversation export index and the end of the docs
- Příkaz: Compute active working time from conversation timestamps
- Příkaz: List the user's own messages from the exported conversations
- Příkaz: List the user's own messages from the exported conversations
- Příkaz: Fill in the remaining documentation sections

</details>

**🤖 Claude Code:**

Dokumentace je doplněná; ještě opravím jednu formulaci a aktualizuju export dnešní konverzace.

<details><summary>Kroky AI (2)</summary>

- Příkaz: Fix one sentence and inspect the export script
- Příkaz: Regenerate the conversation export and scan it for secrets

</details>

