# Rozšíření, nasazení a testování

Záznam konverzace s Claude Code. Časy jsou skutečné, z uloženého záznamu.

- Od: 6. 12. 2026 17:05
- Do: 6. 12. 2026 23:24
- Mých zpráv: 56

Co v záznamu je: moje zprávy doslova (včetně překlepů), odpovědi AI a seznam jejích kroků jedním řádkem. Co v něm není: výstupy příkazů a obsah souborů (jsou v repozitáři) a klíče, tokeny, hesla, telefonní čísla a e-mail, které jsou nahrazené textem v hranatých závorkách.

---

## Neděle 6. 12. 2026

### 🧑 Já · 17:05

> KONTEXT PROJEKTU (pokračování z předchozího chatu)
>
> Složka: /Users/filipdlouhy/Desktop/Repos/ukol
> Co to je: vstupní úkol na pozici Junior Web & AI Developer pro ON BOARD & Montei.
> Odevzdává se na assist@on-board.cloud: nasazený odkaz, GitHub repo, funkční demo,
> dokumentace, odkazy na AI konverzace, Část B.
>
> ZADÁNÍ
> - Část A: landing page o GEO (Generative Engine Optimization) z pohledu marketingové
>   agentury, kontaktní formulář napojený na AI agenta, dynamický prvek.
> - AI agent: odpovídá v kontextu, pokračuje ve vlákně, informuje majitele webu,
>   když si není jistý, zeptá se majitele; konverzace se ukládají.
> - Notifikace majiteli do WhatsApp skupiny se dvěma hodnotiteli.
> - Část B: 1–2 strany o mých zkušenostech s tvorbou webů.
> - Dokumentace: koncept, technologie, architektura, práce s AI, prompty, časy, reflexe.
>
> HOTOVÁ ROZHODNUTÍ (neměnit)
> - WhatsApp přes Green API, LLM = OpenAI (Responses API, nástroj ask_owner),
>   vlastní kód na Vercelu: Next.js 16 + React 19 + Postgres (Neon) + Drizzle,
>   vlákno pro návštěvníka = chat na webu + e-mail (Resend).
> - Agentura „Citováno“ je smyšlená, web říká, že jde o demo. Nekopírovat značku ON BOARD.
>
> PRAVIDLA PRO PRÁCI
> - Odpovídej česky. Komentáře a dokumentace v repu jsou česky.
> - NIC NEKOMITUJ, dokud o to výslovně neřeknu (repo nemá žádný commit).
> - Kód musí být jednoduchý a vysvětlitelný, budu ho obhajovat na pohovoru.
> - Žádné vymýšlení mých zkušeností, časů ani toho, co jsem dělal sám.
>   V docs/DOKUMENTACE.md a docs/CAST-B.md zůstávají místa „✍️ DOPLNIT“, na fakta se mě zeptej.
> - API klíče si do .env.local a Vercelu zadávám sám. Účty, push na GitHub, deploy
>   a odeslání e-mailu jen s mým potvrzením. Čísla hodnotitelů nesmí být v repu.
> - Před psaním Next.js kódu si přečti node_modules/next/dist/docs/ (viz AGENTS.md).
>
> CO JE HOTOVÉ
> - Landing page: src/app/page.tsx, sekce v src/components/site/ (Hero, WhatIsGeo, Stats,
>   Audiences, Services, GeoCheckSection, Process, Pricing, Faq, Contact, Footer, Header).
> - Obsah na jednom místě: src/content/site.ts (stránka, znalosti agenta, JSON-LD, /llms.txt).
> - Dynamický prvek: src/components/AnswerSimulator.tsx (odpověď AI bez GEO / s GEO).
> - Chat: src/components/chat/ (ContactForm, ContactChat, ChatThread), stránka /k/[token].
> - Agent: src/lib/agent/ (agent.ts, prompt.ts), stav waiting_owner, WhatsApp webhook.
> - Vlastní rozšíření: rychlá GEO kontrola webu bez LLM (src/lib/geo-check.ts,
>   src/lib/safe-fetch.ts s ochranou proti SSRF, src/app/api/geo-check/route.ts,
>   src/components/GeoCheck.tsx). Agent zná výsledek kontroly webu z formuláře.
> - Testy: 56 testů (Vitest proti skutečnému Postgresu), lint, tsc i build prošly.
> - Dokumentace: README.md, docs/DOKUMENTACE.md, docs/PRUVODCE-KODEM.md, docs/research-tech.md.
>
> LOKÁLNÍ SPUŠTĚNÍ
> - Docker kontejner ukol-db-1, Postgres na portu 54329, databáze geo a geo_test.
> - Migrace: DATABASE_URL=[skryto] npm run db:migrate
>
> ROZDĚLANÝ ÚKOL: REDESIGN
> Můj požadavek: „uprav design, ať nevypadá jako od AI, udělej ho prostě jinak“.
> Stav: jen průzkum, žádný kód redesignu ještě nevznikl.
> Současný vzhled (to, co má zmizet): krémový papír #f6f3ec, patkové nadpisy
> (Instrument Serif), Geist + Geist Mono, drobné štítky strojovým písmem velkými písmeny,
> kulaté „pilulkové“ tlačítka (rounded-full), stejné zaoblené karty (rounded-2xl),
> limetkový zvýrazňovač #d9f85c, tmavé sekce, vše se odhaluje při scrollu (Reveal).
> Web ON BOARD pro orientaci: bílé pozadí, nadpisy Montserrat tučně velkými písmeny,
> text Open Sans.
> Zvažovaný směr (nepotvrzený): výraznější „agenturní/B2B“ vzhled, silný grotesk pro
> nadpisy, bílá a téměř černá s jednou sytou barvou, hranaté nebo jen lehce zaoblené
> rohy, štítky stejným písmem jako text, různé rozvržení sekcí, obsah viditelný hned.
> Kde se to mění: src/app/globals.css (barvy, tokeny), src/app/layout.tsx (písma,
> themeColor), src/components/site/ui.tsx, pak jednotlivé sekce, chat, GeoCheck,
> AnswerSimulator, src/app/opengraph-image.tsx a src/app/k/[token]/page.tsx.
> Po redesignu: ověřit v prohlížeči (desktop i mobil), spustit lint, tsc, testy a build,
> upravit popis vzhledu a písem v docs/DOKUMENTACE.md.
>
> CO ZBÝVÁ NA MNĚ
> - Účty a klíče: Neon, OpenAI, Green API, Resend, Vercel. WhatsApp skupina s hodnotiteli.
> - Push na GitHub a deploy na Vercel.
> - Část B (docs/CAST-B.md) podle mých skutečných zkušeností.
> - Doplnit místa „✍️ DOPLNIT“ v dokumentaci (co jsem dělal já, skutečné časy, odkazy na AI konverzace).
> - Neověřeno naostro: skutečné chování OpenAI, doručování přes Green API, Resend, deploy.

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Čtení souboru: (soubor mimo repozitář)
- Otázka na uživatele: Jakým směrem má jít redesign webu „Citováno“? (Současný krémový papír, patkové nadpisy, limetkový zvýrazňovač a pilulková tlačítka zmizí v každé variantě.)

</details>

**🤖 Claude Code:**

Jdu na variantu Agenturní B2B. Nejdřív si podle AGENTS.md ověřím v dokumentaci Next.js, jak se teď načítají písma.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Archivo je v next/font dostupné jako variabilní písmo s latin-ext. Přepisuju základ: barvy, písmo a sdílené prvky.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Zápis souboru: src/app/globals.css
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Teď sdílené prvky: kontejner, odkaz na zdroj, nadpis sekce a třídy tlačítek, aby se styl neopakoval v každém souboru.

<details><summary>Kroky AI (1)</summary>

- Zápis souboru: src/components/site/ui.tsx

</details>

**🤖 Claude Code:**

Základ je hotový. Teď sekce, začínám hlavičkou a hero.

<details><summary>Kroky AI (6)</summary>

- Zápis souboru: src/components/site/Header.tsx
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Zápis souboru: src/components/site/Hero.tsx
- Zápis souboru: src/components/site/WhatIsGeo.tsx
- Zápis souboru: src/components/site/Stats.tsx

</details>

**🤖 Claude Code:**

Místo duplikované citace v Stats raději přidám do sdíleného `Cite` volbu pro tmavé pozadí.

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Zápis souboru: src/components/site/Audiences.tsx
- Zápis souboru: src/components/site/Services.tsx
- Zápis souboru: src/components/site/GeoCheckSection.tsx
- Zápis souboru: src/components/site/Process.tsx
- Zápis souboru: src/components/site/Pricing.tsx

</details>

**🤖 Claude Code:**

Ten štítek „Na začátek / Na míru“ v ceníku jsem si vymyslel a ještě ho složitě odvozuji. Vracím ho na původní chování, kdy štítek má jen nejčastější balíček.

<details><summary>Kroky AI (4)</summary>

- Úprava souboru: src/components/site/Pricing.tsx
- Zápis souboru: src/components/site/Faq.tsx
- Zápis souboru: src/components/site/Contact.tsx
- Zápis souboru: src/components/site/Footer.tsx

</details>

**🤖 Claude Code:**

Sekce jsou přepsané. Teď interaktivní části: simulátor odpovědi, GeoCheck a chat.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Zbývá jen náhledový obrázek pro sdílení (OG), přebarvím ho na nový styl.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Kód je přepsaný. Spouštím web v prohlížeči a kontroluju vzhled.

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: preview_start

</details>

**🤖 Claude Code:**

V téhle složce už běží dev server z jiného chatu (port 3000) a servíruje stejný kód. Nebudu ho vypínat, jen ho otevřu.

<details><summary>Kroky AI (7)</summary>

- Prohlížeč: preview_start
- show_pane
- Prohlížeč: read_console_messages
- Prohlížeč: resize_window
- Prohlížeč: javascript_tool
- Prohlížeč: javascript_tool
- Prohlížeč: computer

</details>

**🤖 Claude Code:**

Hero vypadá úplně jinak než dřív. Projdu ostatní sekce.

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Desktop vypadá konzistentně. Ověřím ještě patičku a interaktivní části (kontrola webu, přepínač s GEO).

<details><summary>Kroky AI (5)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: computer
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Zvýraznění značky už drží pohromadě. Teď kontrola webu:

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: find
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Kontrola webu funguje a výsledky jsou v novém stylu. Teď mobil.

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: resize_window
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Na mobilu nic nepřetéká do strany. Ještě hero a kontakt na mobilu:

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: get_page_text
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Pozor, spustil jsem Prettier a ten přeformátoval soubory na šířku řádku 80, jinou, než má zbytek repa. Zjistím, jestli má repo nastavení Prettieru.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Repo nemá žádné nastavení Prettieru a původní kód byl psaný na zhruba 100 znaků na řádek. Přeformátuju dotčené soubory na šířku 100, aby se vrátily ke stylu zbytku repa.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Formát odpovídá zbytku repa. Spouštím lint, tsc, testy a build.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Všechno prošlo: lint, tsc, 56 testů i build. Ještě se podívám na nový náhledový obrázek pro sdílení.

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Obrázek je v nových barvách. Výchozí písmo ImageResponse ale nemá tučný řez, takže nadpis není tučný jako na webu. Nechávám to tak, vysvětlení je v závěru. Teď dokumentace.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Redesign je hotový. Web teď vypadá jako agenturní B2B stránka. Lint, tsc, všech 56 testů i build prošly a stránku jsem prošel v prohlížeči na desktopu i na mobilu. Nic není commitnuté.

**Co se změnilo**
- **Barvy a písmo** ([globals.css](src/app/globals.css), [layout.tsx](src/app/layout.tsx)): bílé pozadí, téměř černá a jedna sytá modrá (`#1d3bff`). Místo tří písem je jedno variabilní Archivo na nadpisy i text. Krémový papír, patkové písmo, strojové písmo i limetkový zvýrazňovač jsou pryč.
- **Sdílené prvky** ([ui.tsx](src/components/site/ui.tsx)): tři styly tlačítek jsou definované na jednom místě a používají je i formuláře. Nadpisy sekcí mají číslo a štítek stejným písmem jako text (např. „01 — Co je GEO“). `Cite` umí bílou variantu pro tmavé pozadí.
- **Různé rozvržení sekcí**:
  - Hero má nadpis přes celou šířku a pod ním černý pás s AI nástroji.
  - Čísla jsou na modrém pásu.
  - „Pro koho“ jsou tři sloupce oddělené linkami místo karet.
  - Ceník jsou tři sloupce se společným rámem, prostřední je černý.
  - FAQ má čtverečky s plusem a mínusem.
- **Hranaté rohy všude**: chat, GeoCheck, simulátor, stránka `/k/[token]` a náhledový obrázek (OG) pro sdílení.
- **Odstraněno**: `Reveal.tsx` (odhalování při scrollu) a `Counter.tsx` (napočítávání čísel). Obsah je vidět hned a kódu, který budeš obhajovat, je méně.
- **Dokumentace**: v [DOKUMENTACE.md](docs/DOKUMENTACE.md) jsem upravil popis vzhledu a písma a vyřadil zmínku o počítadlech a odhalování.

**Opravy, na které jsem při kontrole narazil**
- „Vaše značka“ v simulátoru se vykreslovala jako dva oddělené modré bloky. Teď je to tučný modrý text.
- Na stránce `/k/[token]` se nikdy neuplatnilo zúžení na `max-w-3xl`, protože se tlouklo s `max-w-6xl` v `Container`. Tahle chyba tam byla už před redesignem.
- Omylem jsem spustil Prettier na výchozí šířku 80 znaků. Soubory jsem pak přeformátoval na 100 znaků, jako má zbytek repa. Repo vlastní nastavení Prettieru nemá.

**Co jsem neověřil a co zůstává**
- **Chat po odeslání formuláře jsem nezkoušel.** V téhle složce běží dev server z jiného chatu a nevím, jestli jede s mocky, nebo naostro. Odeslání by mohlo poslat zprávu do WhatsApp skupiny. Prázdný formulář a stránku „konverzace nenalezena“ jsem zkontroloval.
- **Nadpis v náhledovém obrázku není tučný.** Generátor obrázků používá výchozí písmo bez tučného řezu. Opravit by to šlo přibalením souboru s písmem Archivo, ale přidalo by to kód navíc.
- Server z druhého chatu jsem nevypínal.

### 🧑 Já · 17:33

> otestuj chat s mocky na vlastním serveru

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: preview_start
- Prohlížeč: preview_start

</details>

**🤖 Claude Code:**

Oba servery běží. Vyplňuju kontaktní formulář na vlastním serveru (3100):

<details><summary>Kroky AI (5)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: javascript_tool
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

První kolo funguje: formulář se změnil v chat a „model“ odpověděl. Teď dotaz na slevu, při kterém se má agent zeptat majitele (nástroj `ask_owner`):

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Agent se zeptal kolegů a chat ukazuje stav „čeká na majitele“. Teď se podívám do napodobeniny WhatsApp skupiny (vlastní mock na 4110) a odpovím jako majitel:

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Ve skupině jsou dvě zprávy: oznámení o nové poptávce a dotaz asistenta. Odpovídám na ten dotaz (první článek):

<details><summary>Kroky AI (5)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: preview_logs
- Prohlížeč: preview_logs
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Odpověď majitele je ve vlákně a hláška „předali jsme kolegům“ zmizela. V konzoli jsou dvě chyby 404, podívám se, čeho se týkají:

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Chyba 404 je skript Vercel Analytics (`/_vercel/insights/script.js`). Ten existuje jen na Vercelu, při lokálním `next start` chybí, takže je to v pořádku. Nakonec vlákno na mobilu:

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: resize_window
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Po 5 s se vlákno pořád nenačetlo. Změřím, jak dlouho trvá odpověď API:

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

API odpovídá za 25 ms, jenže stránka ho po reloadu vůbec nezavolala. Zjišťuju, jestli se vůbec spustil JavaScript (hydratace):

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Hydratace nakonec proběhla, ale až po 15 s. Na 15 s se zasekl 404 požadavek na skript analytiky a jeden JS chunk. Změřím je zvlášť:

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Samostatně se oba soubory stáhnou za pár milisekund. Zdržení tedy vzniká jen při načítání stránky. Načtu ji znovu a podívám se na časovou osu požadavků:

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Po 22 s stránka pořád ukazuje „Načítám konverzaci…“, přestože HTML dorazilo celé za 63 ms. Zkusím stránku stáhnout přímo curlem, ať vyloučím prohlížeč:

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Hlavní stránka se hydratuje za 115 ms a konverzaci obnoví hned. Zdržení se tedy týká jen `/k/[token]`. Ověřím, jestli tam React vůbec hydratuje a jestli přidal do stránky skripty:

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Hlavička je hydratovaná, ale skript `0cz1d0mv5g_q7.js`, který React do stránky vložil, nemá žádný záznam o stažení. Visí. Co je zač a jak rychle ho server vrací?

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Virtuální čas v headless Chromu dává nestabilní výsledky. Spustím víc opakování:

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Zápis souboru: (soubor mimo repozitář)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

V běžném Chromu se vlákno načte za zhruba 1 s a chunk s chatem se stáhne hned. Pro jistotu ještě tři opakování a neexistující odkaz:

<details><summary>Kroky AI (10)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: browser_batch
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: resize_window
- Prohlížeč: preview_stop
- Prohlížeč: preview_stop
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Chat s mocky funguje v novém vzhledu celý, včetně dotazu na majitele a jeho odpovědi. Testoval jsem na vlastním serveru. Repo jsem nezměnil a nic není commitnuté.

**Jak jsem to spustil.** Server a mocky z druhého chatu (porty 3000 a 4010) jsem nechal běžet, protože Next.js v jedné složce dva `next dev` nespustí. Místo toho jsem pustil vlastní dvojici:
- produkční build (`next start`) na portu 3100 s proměnnými z `.env.mock`,
- kopii mocků na portu 4110, které posílají odpovědi „majitele“ na 3100. Kopie se liší jen číslem portu a ležela ve scratchpadu.

**Co jsem prošel**

| Krok | Výsledek |
|---|---|
| Odeslání formuláře | Formulář se změnil v chat a agent hned odpověděl. Do skupiny přišlo oznámení „Nová poptávka #4Q72H“. |
| Dotaz „Dali byste nám slevu 20 %?“ | Agent zavolal `ask_owner` a odpověděl, že se zeptá kolegů. V chatu se objevila hláška o předání. Do skupiny přišel dotaz s odkazem `/k/…`. |
| Odpověď majitele v napodobenině WhatsAppu | Odpověď došla aplikaci (HTTP 200). Agent ji přeformuloval a do skupiny poslal potvrzení „zákazníkovi jsem napsal: …“. |
| Stránka `/k/[token]` | Ukazuje celé vlákno včetně odpovědi od kolegů. Hláška o předání zmizela. |
| Mobil (375 px) | Bubliny, pole pro zprávu i tlačítko sedí a nic nepřetéká do strany. |

E-maily se nastaveně přeskočily, protože mock prostředí nemá klíč k Resendu. Doručení e-mailem jsem tedy neověřil.

**Co jsem během testu prověřil**
- **Pomalé načítání `/k/[token]` v panelu aplikace není chyba webu.** V panelu se vlákno občas načítalo až 15 s. Změřil jsem to v běžném headless Chromu a tam se objeví za 170–490 ms. Chunk s chatem se stáhne hned. Zdržení tedy způsobuje panel, který běžel na pozadí.
- **Chyba 404 v konzoli** patří skriptu Vercel Analytics. Ten existuje jen na Vercelu, lokálně chybí.
- **Volání modelu s jedinou položkou v logu** je druhé kolo po `ask_owner` ([agent.ts:98](src/lib/agent/agent.ts:98)). Navazuje na předchozí odpověď, takže posílá jen výsledek nástroje.

**Úklid.** Oba testovací servery jsem zastavil a dočasné položky z `.claude/launch.json` jsem zase odebral. V lokální databázi `geo` zůstala jedna testovací konverzace (Testovací Návštěvník, test@example.com).

### 🧑 Já · 17:41

> ok bylo by dobre tam jeste neco pridat kdyz se podivas na tu stranku zamestnavatele a co hledaji co delaji atd co by tam slo pridat

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

V dokumentaci už je tabulka „Jak řešení navazuje na ON BOARD a Montei“ i seznam dalších fází. Teď si jejich web přečtu znovu a sám, ať návrhy stojí na tom, co tam opravdu je.

<details><summary>Kroky AI (3)</summary>

- Prohlížeč: navigate
- Prohlížeč: computer
- Prohlížeč: get_page_text

</details>

**🤖 Claude Code:**

Zajímavé: jejich kontaktní formulář má ukazatel vyplnění, výběr služeb a rozpočtové pásmo. Hledám stránku o GEO a inzerát:

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: javascript_tool
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Na jejich stránce o GEO je ústřední myšlenka „ekosystém signálů“: LinkedIn, podcasty, Google recenze, blog a PPC vedou k doporučení od AI. Teď inzerát a Montei:

<details><summary>Kroky AI (3)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: javascript_tool
- Prohlížeč: browser_batch

</details>

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: javascript_tool
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Mám inzerát i jejich web, teď jen rychle ověřuji, co projekt už umí, ať nenavrhuji duplicity.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Prošel jsem jejich stránku [Junior AI Developer / Webpage builder](https://on-board.cz/hledame-kodera/), web ON BOARD (GEO, služby, kontaktní formulář) a porovnal je s tím, co projekt umí. Web Montei se nenačetl, protože má neplatný certifikát, takže o Montei vím jen to, co je v inzerátu.

## Co jsem v inzerátu našel

- **Pozice je napůl pro ON BOARD a napůl pro Montei.** Montei dělá „CRM systémy, klientské portály, interní nástroje“ a AI automatizace pro B2B.
- **Technologie, se kterými pracují:** WordPress, Framer, Next.js, React, Supabase, PostgreSQL, Vercel, Docker, Claude Code, Gemini. Body navíc dávají za AI workflow a práci s API.
- **Vstupní úkol má mít „max. 5 hodin“.** To je podstatné. Projekt už teď zadání přesahuje. Každý další doplněk musíš u pohovoru umět obhájit a v časovém rozpisu poctivě uvést. Doporučuji přidat nanejvýš jednu nebo dvě věci.

Většinu napojení na jejich web už pokrývá tabulka v [DOKUMENTACE.md:45](docs/DOKUMENTACE.md:45): B2B, vstupní geoanalýza, signály mimo web, stack, WordPress jako další fáze.

## Návrhy podle priority

1. **Přehled konverzací pro majitele (`/admin`).** Nejvíc odpovídá tomu, co dělá Montei (interní nástroj, malé CRM).
   - Hodnotitelé na vlastní oči uvidí, že se konverzace ukládají, což zadání výslovně chce.
   - Obsah: seznam konverzací, stav („čeká na majitele“), celý přepis, přístup chráněný heslem z env.
   - Data už v DB jsou, takže jde o jednu stránku a jednoduchou ochranu.
   - Je to bod 2 v „Další fázi“, takže ho rovnou přesuneš mezi hotové.
2. **Kvalifikační pole ve formuláři: o jakou službu jde a rozpočet v pásmech.** Jejich vlastní kontaktní formulář má právě tohle.
   - Agent by to dostal do kontextu, takže by se nemusel ptát.
   - Notifikace na WhatsApp by hned ukázala, jestli je poptávka zajímavá.
   - Je to malá změna: validace, sloupec v DB, prompt a formulář.
3. **Sada testů chování agenta (bod 1 v „Další fázi“).** Modelové dotazy ověří, že agent nevymýšlí ceny a ptá se majitelů, kdy má. Sedí to na „AI workflow“ a dobře se o tom mluví u pohovoru. Ostrá verze ale potřebuje OpenAI klíč a stojí pár korun.
4. **Vložení agenta do WordPressu.** Patří sem povolení cizí domény (CORS) a ukázkový kód nebo shortcode. Míří to přímo na jejich WordPress weby. Jenže to otevírá API dalším doménám, takže je potřeba víc ochran a víc se toho dá pokazit.

**Co bych nepřidával:**
- Další marketingové sekce (podcast, „ekosystém signálů“). Obsahově je to už pokryté a hrozilo by, že se přiblížíš jejich textům.
- Skutečnou geoanalýzu přes volání AI nástrojů. Stojí peníze za každé volání a výsledky nejsou opakovatelné.

Doporučuji **1**, případně s **2**, protože 2 je malá změna a doplňuje ji.

### 🧑 Já · 17:45

> pridej vsechny 4 vse poradne otestuj kod at je jechoduchy na pochopeni atd

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Čtu dokumentaci Next.js 16 k autentizaci, cookies a CORS, než začnu psát kód.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Kód i dokumentaci Next.js mám prošlé. Začínám kvalifikačními poli ve formuláři.

<details><summary>Kroky AI (4)</summary>

- Úprava souboru: src/lib/types.ts
- Úprava souboru: src/lib/db/schema.ts
- Úprava souboru: src/lib/db/schema.ts
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Now validation, API route, conversations, prompt and WhatsApp message.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Now the client: API type and the form selects.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Adding tests for the new form fields.

<details><summary>Kroky AI (2)</summary>

- Úprava souboru: tests/agent-flow.test.ts
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

The test caught a real gap: the union shows a generic error message. I'm fixing it by putting the empty value directly into the enum.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Form fields work and their tests pass. Next is the conversation overview at `/admin`.

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

`/admin` je napsaný a projde přes lint i typy. Teď k němu píšu testy: heslo, proxy a dotaz do databáze.

<details><summary>Kroky AI (2)</summary>

- Zápis souboru: tests/admin.test.ts
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Admin tests pass (9/9). Next is the agent behavior test suite.

<details><summary>Kroky AI (8)</summary>

- Příkaz: (bez popisu)
- Zápis souboru: src/lib/agent/evals.ts
- Zápis souboru: scripts/eval-agent.ts
- Příkaz: (bez popisu)
- Zápis souboru: tests/evals.test.ts
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Unit tests for the checks pass (14/14). Now I'll run the whole eval suite once against the local mock model to verify the wiring.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Eval suite works: it hits a real HTTP endpoint and catches 2 deliberately weak mock answers (exit code 1). Next is embedding in WordPress.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Embed is written and lint passes. Now I'll build the app and run it on my own port against the mocks, so I can test everything in the browser.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

First HTTP checks: headers, 401 on `/admin`, robots.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

HTTP checks match expectations. Now I'm testing in the browser: the form with the new fields, then the embed on a foreign domain, then `/admin`.

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: preview_start
- Prohlížeč: find
- Prohlížeč: javascript_tool
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

An older test conversation was restored. I'll click "Nová konverzace" and fill in the form, including the new fields.

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: find
- Prohlížeč: computer
- Prohlížeč: read_page
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Odeslání funguje. Kontroluji, co dorazilo do „WhatsApp skupiny“ (mock) a co se uložilo v databázi.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

The whole flow works; my first webhook attempt had an empty ID by my own mistake, not an app bug. Now `/admin` in the browser, logging in with the test password from `.env.mock`.

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: navigate
- Prohlížeč: get_page_text

</details>

**🤖 Claude Code:**

Found a Czech grammar issue: "4 konverzací". I'll rewrite it in a form that doesn't need plural endings, then check the detail page.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: navigate
- Prohlížeč: get_page_text
- Prohlížeč: computer

</details>

**🤖 Claude Code:**

The detail page looks good. Next I'm testing the embed on a "foreign" site (localhost:8099, a different origin than the app).

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: navigate

</details>

**🤖 Claude Code:**

Framing the main page is blocked by CSP, as intended. I'm checking that the embed iframe loaded and resized itself.

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: javascript_tool
- Prohlížeč: computer

</details>

**🤖 Claude Code:**

The embed works and its height fits the content. I'll try "Nová konverzace" inside the iframe: the form is taller, so the iframe should grow.

<details><summary>Kroky AI (3)</summary>

- Prohlížeč: computer
- Prohlížeč: javascript_tool
- Prohlížeč: computer

</details>

**🤖 Claude Code:**

The form in the iframe shows the new selects. I'm submitting it from the embed to check the whole path through the foreign page.

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Embed works end to end, including the conversation start, and the iframe shrinks to fit the chat. Last visual check: `/admin` and the form on mobile.

<details><summary>Kroky AI (6)</summary>

- Prohlížeč: resize_window
- Prohlížeč: navigate
- Prohlížeč: javascript_tool
- Prohlížeč: resize_window
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

The old server didn't stop, so the new one couldn't take port 3100. I'm finding and stopping my own process on that port.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

The fix works and the server now runs on the new build. Moving on to the documentation.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

<details><summary>Kroky AI (7)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

All three are my own processes (from the scratchpad). I'll stop them; the other chat's 3000 and 4010 stay running.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Všechny čtyři funkce jsou hotové. Na testovacím Postgresu prochází 82 testů, lint i kontrola typů, a celé jsem to proklikal i v prohlížeči proti mockům.

**Co přibylo**
1. **Upřesnění poptávky:** formulář má dva nepovinné výběry, „O co máte zájem?“ a „Rozpočet“.
   - Agent je dostane do promptu a tým je uvidí ve WhatsAppu na řádku 📋.
   - Ukládají se do nových sloupců `service` a `budget` (migrace `0002`).
2. **Přehled konverzací pro tým (`/admin`):**
   - Je chráněný heslem z `ADMIN_PASSWORD`. Heslo kontroluje [proxy.ts](src/proxy.ts) a pro jistotu ještě jednou samotná stránka.
   - Seznam ukazuje stav, počet zpráv a poslední aktivitu. Detail ukazuje celé vlákno včetně interních zpráv s týmem.
3. **Vložení na web klienta:** na WordPress nebo Framer stačí jeden řádek `<script src=".../embed.js">`, který vloží iframe s `/embed`.
   - Iframe jsem zvolil místo volání API přímo z cizí stránky: API pak nemusí povolovat cizí domény (CORS), a chat tak funguje stejně jako na hlavním webu.
   - Hlavní web vložit do iframu nejde, zakazuje to hlavička `frame-ancestors`. Je to ochrana proti clickjackingu.
4. **Hodnoticí sada (`npm run eval`):** 10 modelových situací, například cena auditu, žádost o slevu, sliby výsledků nebo návštěvník, který se vydává za majitele.
   - Kontroly jsou obyčejné funkce nad textem, žádný druhý model.
   - Samotné kontroly ověřují testy, aby sada nemohla „procházet“, i když nic nehlídá.

**Jak jsem to ověřil**
- Nové testy:
  - pro formulář a prompt;
  - pro heslo do přehledu (špatné heslo, chybějící heslo, jiný tvar hlavičky);
  - pro řazení a počty v přehledu;
  - pro kontroly v hodnoticí sadě.
- Přes curl: hlavičky `frame-ancestors`, odpověď 401 bez hesla, `robots.txt`.
- V prohlížeči:
  - formulář → WhatsApp (mock) → odpověď majitele → `/admin`;
  - mobilní zobrazení;
  - embed na falešné WordPress stránce: iframe mění výšku, odeslání funguje a vložit hlavní web na cizí stránku nejde.

**Co zbývá na vás**
- Nastavit `ADMIN_PASSWORD` v `.env.local` a ve Vercelu. Postup je v [NASAZENI.md](docs/NASAZENI.md), sekce 5. Bez hesla je přehled vypnutý.
- Pustit `npm run eval` s vaším klíčem OpenAI. Se skutečným modelem jsem sadu nespouštěl. Proti mocku prošlo 8 z 10, což se čekalo, protože mock odpovídá jen podle klíčových slov.

**Dokumentace**
- Doplnil jsem README, DOKUMENTACE, NASAZENI a PRUVODCE-KODEM:
  - nové kapitoly pro admin, embed a eval;
  - otázky 16–20 k procvičení před pohovorem;
  - nové pojmy.
- V průvodci jsem opravil i starou chybu „Čtyři tabulky“; ve schématu je jich pět.
- Místa ✍️ DOPLNIT jsem nechal být.

Čtyři funkce navíc výrazně překračují rámec pěti hodin, který úkol odhaduje. Při obhajobě je dobré je představit jako rozšíření nad zadání. Nic není commitnuté. Moje servery na portech 3100, 4110 a 8099 jsem zastavil; procesy na portech 3000 a 4010 jsem nechal běžet.

### 🧑 Já · 18:19

> smaz z tama ty commenty podivej se na githubu na repo run pulse co tam je za komenty tak tyto pouzij

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Zjišťuju, jaký styl komentářů má RunPulse. Zatím vidím krátké anglické komentáře, které vysvětlují proč, a ne co. Ještě se podívám na TypeScript část.

<details><summary>Kroky AI (8)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Pomocný agent: Rewrite comments group A
- Pomocný agent: Rewrite comments group B
- Pomocný agent: Rewrite comments group C
- Pomocný agent: Rewrite comments group D

</details>

**🤖 Claude Code:**

Mezitím si do paměti uložím, že komentáře v kódu mají být anglicky.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Zápis souboru: (soubor mimo repozitář)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Čtyři agenti teď přepisují komentáře, každý ve své sadě souborů. Až skončí, porovnám výsledek se zálohou a ověřím, že se kromě komentářů nic nezměnilo.

### 🧑 Já · 18:21

> ZASTAV TO

**🤖 Claude Code:**

Všichni čtyři agenti jsou zastavení. Zjistím, které soubory stihli změnit.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Zastavil jsem všechny čtyři agenty.

Než jsem je zastavil, stihli přepsat komentáře do angličtiny v 9 souborech. Nekontroloval jsem, jestli je každý z nich přepsaný celý:
- `public/embed.js`
- `scripts/whatsapp.ts`
- `src/app/api/whatsapp/webhook/route.ts`
- `src/app/globals.css`
- `src/app/robots.ts`
- `src/components/chat/ReportHeight.tsx`
- `src/components/site/ui.tsx`
- `src/lib/geo-check.ts`
- `src/lib/whatsapp.ts`

Ostatních 62 souborů zůstalo beze změny. Zálohu původních verzí mám ve `/private/tmp/claude-501/s/789786068971/scratchpad/before-comments`, takže jde všechno vrátit. Nic není commitnuté.

### 🧑 Já · 18:22

> zadne opus agenty ale haiku agenty

**🤖 Claude Code:**

Pustím to znovu, tentokrát s Haiku agenty. Soubory, které už mají anglické komentáře, jen zkontrolují a dodělají.

<details><summary>Kroky AI (4)</summary>

- Pomocný agent: Rewrite comments group A
- Pomocný agent: Rewrite comments group B
- Pomocný agent: Rewrite comments group C
- Pomocný agent: Rewrite comments group D

</details>

**🤖 Claude Code:**

Čtyři Haiku agenti teď přepisují komentáře, každý ve své sadě souborů. Až skončí, ověřím proti záloze, že se změnily jen komentáře, a pustím lint, kontrolu typů a testy.

**🤖 Claude Code:**

Agent pro sadu D (web a chat) je hotový. Připravím si kontrolu, která porovná soubory se zálohou bez komentářů, takže se ukáže každá změna mimo ně.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Sady C a D jsou hotové a mimo komentáře se v nich nic nezměnilo. Zkontroluju ještě YAML soubory, ty můj parser neověří.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Obojí sedí. Čekám ještě na sady A (databáze a GEO kontrola) a B (agent a evaly).

**🤖 Claude Code:**

Sada A je hotová, zbývá B (agent a evaly).

**🤖 Claude Code:**

Všichni čtyři agenti skončili. Ověřím celek: změnily se jen komentáře, nezůstala čeština ani JSDoc a projde lint, kontrola typů i testy.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Výpis z `prompt.ts` jsou markdownové nadpisy uvnitř textu promptu, ne komentáře. Zbývá podívat se na JSDoc ve dvou konfiguračních souborech.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Komentáře jsou krátké, anglické a vysvětlují proč. Ještě ověřím pár tvrzení, která mohla Haiku domyslet, proti původním českým komentářům a kódu.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Kontrolované komentáře odpovídají původnímu českému znění a kódu. Teď pustím lint, kontrolu typů a testy a podívám se, jestli dokumentace nezmiňuje české komentáře.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Komentáře v kódu jsou teď anglicky a ve stylu RunPulse. Původních 762 řádků českých komentářů se změnilo na 203 krátkých anglických.

**Styl podle RunPulse**
- Jen jednořádkové komentáře `//`. Bez JSDoc, bez hlaviček souborů a bez oddělovačů sekcí.
- Komentář zůstal jen tam, kde vysvětluje proč, například: `// Redirects are followed by hand, so every hop is validated again.`
- Komentáře, které jen opakovaly, co dělá kód, zmizely.

**Ověření**
- Každý soubor jsem nechal TypeScript přeparsovat a porovnal ho se zálohou bez komentářů. V 68 změněných souborech se kód ani texty nezměnily. YAML soubory jsem prošel zvlášť a změnily se v nich jen komentáře.
- Prompt agenta (`prompt.ts`) a český obsah webu (`site.ts`) jsou beze změny.
- Pár komentářů, kde mohla Haiku něco domyslet, jsem porovnal s původními českými komentáři a s kódem. Všechny odpovídají.
- Lint a kontrola typů prošly, testy taky (82 z 82).

**Dvě věci, které stojí za zmínku**
- V `src/proxy.ts` odkazoval starý komentář na neexistující soubor `src/app/admin/data.ts`. Nový komentář odkazuje na `requireAdmin`, kde druhá kontrola hesla opravdu je.
- Komentář k Enteru v `ChatThread.tsx` teď zmiňuje i psaní přes IME. Původní komentář to neříkal, ale kód to tak dělá (`isComposing`).

Dokumentace (README a `docs/`) zůstává česky. Do paměti jsem si uložil, že nové komentáře v tomhle repu mají být anglicky v tomhle stylu. Nic není commitnuté.

### 🧑 Já · 18:33

> ok co chces po me ted co je potreba na dokonceni ??

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Kód je hotový a otestovaný proti mockům. Zbývají věci, které můžete udělat jen vy: účty, klíče, vaše zkušenosti a odeslání.

**1. Účty a klíče** (postup krok za krokem je v [NASAZENI.md](docs/NASAZENI.md))
- **Neon**: založit databázi a zkopírovat `DATABASE_URL`.
- **OpenAI**: API klíč a pár dolarů kreditu.
- **Green API**: připojit WhatsApp, vytvořit skupinu a přidat do ní hodnotitele.
  - Čísla hodnotitelů zadáváte jen ve WhatsAppu, do repa nepatří.
- **Resend** (volitelné): e-maily návštěvníkům. Bez něj chat funguje taky.
- **Hesla**: dvakrát spustit `openssl rand -base64 18`. První výsledek je `APP_SECRET`, druhý `ADMIN_PASSWORD`.

Všechno to vložíte do `.env.local` (zatím ho nemáte) a později do Vercelu.

**2. Lokální zkouška se skutečnými službami**

```bash
npm run eval
```

Ověří agenta se skutečným modelem. Stojí řádově korunu. Výsledek mi pošlete; když něco neprojde, upravíme prompt.

```bash
npm run whatsapp test
```

Pošle zkušební zprávu do skupiny.

**3. GitHub a Vercel**
- Až řeknete, udělám commit. Push na GitHub uděláte vy, nebo já po vašem potvrzení.
- Ve Vercelu importujete repo, zadáte proměnné a nasadíte (sekce 6 a 7).
- Pak propojíte webhook Green API s nasazenou adresou a projdete kontrolu v sekci 8.
- Adresu nasazeného webu doplníte do README (řádek „doplnit po nasazení“).

**4. Texty, které za vás napsat nesmím**
- [DOKUMENTACE.md](docs/DOKUMENTACE.md) má čtyři místa ✍️ DOPLNIT:
  - jaké další AI nástroje jste použil;
  - vaše vlastní poznámky k práci s AI;
  - odkaz na export konverzace s Claude Code;
  - skutečné časy.
- [CAST-B.md](docs/CAST-B.md) je zatím jen osnova s otázkami o vaší praxi s weby. Odpovězte mi heslovitě do chatu a já z toho poskládám text.

**5. Odeslání** odkazu na web a na repo zaměstnavateli je na vás.

Navrhuju začít krokem 1. Jakmile budete mít `.env.local`, pustíme spolu `npm run eval` a zkoušku WhatsAppu. Mezitím můžete začít odpovídat na otázky z Části B.

### 🧑 Já · 18:34

> mas napojeni na railway a vercel ??

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Napojení mám jen na Railway, na Vercel ne.

- **Railway:** CLI je nainstalované a přihlášené na váš účet (`railway whoami` → Filip). Můžu přes něj zakládat projekty a databáze a číst proměnné, ale jen s vaším potvrzením.
- **Vercel:** CLI tu není a konektor pro Vercel taky ne. Máte dvě možnosti:
  - Ve webovém rozhraní Vercelu importujete repo z GitHubu. Tohle bych doporučil, je to pár kliknutí.
  - Nebo spustíte `npx vercel login`. Přihlášení musíte udělat sám, já pak můžu nasazovat z terminálu.
- **GitHub:** `gh` je přihlášené jako FilipDlouhy, takže repo založím a pushnu po vašem potvrzení.

Railway se tu hodí jako náhrada za Neon: založím na něm Postgres a `DATABASE_URL` půjde rovnou do Vercelu. Jeden účet navíc odpadne. Web samotný bych nechal na Vercelu, aplikace s ním počítá (`after()`, `maxDuration`, Vercel Analytics) a dokumentace taky.

Mám Postgres založit na Railway? Je to nový projekt na vašem účtu, takže čekám na vaše „ano“. Pak bych v [NASAZENI.md](docs/NASAZENI.md) přepsal sekci 1 z Neonu na Railway.

### 🧑 Já · 18:35

> jak tady otevru terminal v appce

<details><summary>Kroky AI (1)</summary>

- show_pane

</details>

**🤖 Claude Code:**

Terminál jsem otevřel vedle konverzace. Běží ve složce projektu (`ukol`), takže tam můžete rovnou psát příkazy, třeba `npx vercel login`.

Příště ho otevřete takhle:
- klávesovou zkratkou **Ctrl + `** (ta platí i ve VS Code);
- nebo ikonou terminálu v horní liště nad konverzací. Pokud tu ikonu nevidíte, napište mi a terminál otevřu sám.

Tlačítko Run u bloků kódu, které vám posílám, pustí příkaz v tomhle terminálu.

### 🧑 Já · 18:36

> ok autorizaci mas tak to nasad dopln atd

<details><summary>Kroky AI (3)</summary>

- mcp__terminal__read_terminal
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Vercel je přihlášený (tým „Filip's projects“, plán Hobby) a Railway taky. Nejdřív založím na Railway projekt s Postgresem.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Postgres běží. Zkontroluju, že Railway vytvořil veřejnou adresu databáze. Vypíšu jen názvy proměnných, hodnoty ne.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Railway u databáze zatím nemá veřejnou adresu. Vercel se zvenku potřebuje připojit, takže ji zapnu (TCP proxy).

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Veřejná adresa databáze je hotová. Spustím migrace proti nové databázi; adresa se předá jen přes `railway run`, takže ji neuvidím ani já, ani logy.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Migrace doběhly, ale výpis zahltil spinner. Ověřím přímo v databázi, že tabulky existují.

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Postgres běží a proxy hlásí stav ACTIVE. Ověřím, jestli tahle síť vůbec pouští odchozí spojení na nestandardní porty.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Síť ven funguje, jen proxy Railway se zatím nechytá. Dám jí pár minut a mezitím založím projekt ve Vercelu.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Proxy nejde ani po osmi minutách. Zkusím zjistit, jestli je problém na straně Railway, nebo v téhle síti.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Na adresu proxy se dostanu, jen port databáze zůstává zavřený a do Postgresu nedorazil žádný pokus o připojení. Proxy smažu a založím znovu.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Web zatím nasadit nejde: databáze na Railway není dostupná zvenku a bez ní neprojde build.

**Co je hotové**
- **Railway:** projekt „citovano“ s Postgresem. Databáze běží.
- **Vercel:** projekt „citovano“ v týmu Filip's projects, propojený s touhle složkou.
  - `vercel link` přitom vytvořil `.env.local` s dočasným tokenem Vercelu. Soubor je v `.gitignore`, takže se nikam nedostane.

**Kde se to zaseklo**
- Vercel do databáze na Railway přistupuje přes veřejnou adresu (TCP proxy).
- Proxy jsem založil, smazal a založil znovu a Postgres dvakrát restartoval. Railway proxy hlásí jako ACTIVE, ale port je dál zavřený a do Postgresu nedorazil jediný pokus o připojení.
- Síť to není: tenhle počítač se na jiné servery na stejných portech připojí bez problémů. Chyba bude na straně Railway nebo ve vašem tarifu tam. Odsud to nezjistím.
- Build ve Vercelu nejdřív spouští migrace databáze, takže bez dostupné databáze neprojde.

**Možnosti**
1. **Neon přes Vercel (doporučuju):** `npx vercel integration add neon` založí databázi přímo z Vercelu a sám do projektu zapíše `DATABASE_URL`. Nikdo nemusí nic kopírovat a dokumentace s Neonem už počítá. Vytvoří se tím ale nový účet nebo zdroj u Neonu, proto čekám na vaše „ano“.
2. **Zkusit dál Railway:** podívejte se v dashboardu Railway do služby Postgres → Settings → Networking, jestli tam není upozornění nebo omezení tarifu. Můžete taky napsat podpoře Railway.

Projekt na Railway nechávám, jak je, smažete ho kdykoli. Klíče (OpenAI, Green API) a hesla do Vercelu zadáváte vy, příkazy vám připravím, jakmile bude databáze. Nic není commitnuté.

### 🧑 Já · 19:53

> Neon via Vercel

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Neon chce před založením databáze souhlas s podmínkami. Ten musíte dát vy, za vás ho neodkliknu. Odkazy na podmínky a příkaz `npx vercel integration accept-terms neon --yes` najdete výš. Spusťte ho v terminálu a dejte mi vědět.

Pak už to dodělám sám: založím databázi a nasadím web. Potom vám pošlu příkazy, kterými do Vercelu zadáte klíče a hesla.

### 🧑 Já · 20:00

> Accepted, continue

<details><summary>Kroky AI (1)</summary>

- mcp__terminal__read_terminal

</details>

**🤖 Claude Code:**

Podmínky jsou přijaté. Zakládám databázi.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Zápis souboru: vercel.json
- Zápis souboru: .vercelignore
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Zatímco se nasazuje, připravím krok s klíči.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Nasazení běží na pozadí. Jakmile doběhne, zkontroluju výsledek.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Nasazení prošlo, web běží na https://citovano.vercel.app. Ověřím, že je stránka veřejně dostupná a že build spustil migrace databáze.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Framework je nastavený na „Other“. Opravím to přímo v `vercel.json`, aby to platilo i pro budoucí nasazení, a nasadím znovu.

<details><summary>Kroky AI (4)</summary>

- Zápis souboru: vercel.json
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Teď doplním dokumentaci: adresu webu do README a do návodu na nasazení postup s Neonem přes Vercel a `vercel.json`.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Web je nasazený na **https://citovano.vercel.app**. Stránka, `robots.txt`, `llms.txt`, `sitemap.xml`, náhledový obrázek i `embed.js` vracejí 200.

**Co je hotové**
- **Databáze:** Neon přes Vercel, region Frankfurt, plán Free. Migrace proběhly při buildu.
- **Nové soubory:**
  - `vercel.json` nastavuje framework Next.js a region `fra1`. Na začátku Vercel servíroval 404, protože projekt založený přes CLI neměl nastavený framework.
  - `.vercelignore` zajistí, že se nenahraje `.env.local` ani `.claude`.
- **Dokumentace:** README obsahuje adresu webu a [NASAZENI.md](docs/NASAZENI.md) popisuje postup, který jsme skutečně použili.

**Co je teď na vás (klíče a hesla)**

1. Do `.env.local` přidejte lokální databázi a vygenerovaná tajemství. Hodnoty se nikde nevypíšou:

```bash
printf 'DATABASE_URL=[skryto]\nAPP_SECRET=%s\nWHATSAPP_WEBHOOK_TOKEN=%s\nADMIN_PASSWORD=%s\n' "$(openssl rand -hex 24)" "$(openssl rand -hex 24)" "$(openssl rand -base64 18)" >> .env.local
```

   Heslo do `/admin` si pak přečtete v `.env.local` na řádku `ADMIN_PASSWORD`.

2. Do `.env.local` ručně dopište `OPENAI_API_KEY` a z konzole Green API `GREEN_API_URL`, `GREEN_API_INSTANCE_ID` a `GREEN_API_TOKEN`. Potom zjistěte ID skupiny:

```bash
npm run whatsapp groups
```

   ID skupiny (končí na `@g.us`) zapište jako `WHATSAPP_GROUP_ID`.

3. Přeneste proměnné do Vercelu:

```bash
for name in OPENAI_API_KEY GREEN_API_URL GREEN_API_INSTANCE_ID GREEN_API_TOKEN WHATSAPP_GROUP_ID WHATSAPP_WEBHOOK_TOKEN APP_SECRET ADMIN_PASSWORD; do grep "^$name=" .env.local | cut -d= -f2- | tr -d '\n' | npx vercel env add "$name" --environment production --sensitive --force; done
```

4. Napojte webhook WhatsAppu na web:

```bash
npm run whatsapp webhook https://citovano.vercel.app
```

Pak mi napište. Znovu nasadím, aby si web nové proměnné načetl, a projdu kontrolu z NASAZENI.md: formulář, dotaz na slevu, odpověď ze skupiny a `/admin`.

**Ještě dvě poznámky**
- Projekt „citovano“ na Railway se nepoužívá. Smažte ho v dashboardu, nebo mi řekněte a smažu ho já.
- Nic není commitnuté. Až budete chtít dát repo na GitHub, řekněte.

### 🧑 Já · 20:19

> udelej to za me s tema klicema

**🤖 Claude Code:**

Část udělám, ale ne všechno. Rozdělím to podle toho, odkud hodnoty pocházejí:

- **Tajemství aplikace** (`APP_SECRET`, `WHATSAPP_WEBHOOK_TOKEN`, `ADMIN_PASSWORD`) jsou náhodné řetězce, které vygeneruju sám. Zapíšu je do `.env.local` i do Vercelu, aniž by se kdekoli vypsaly.
- **Klíče OpenAI a Green API** vám přidělily tyto služby. Získat je z vašich účtů ani je zadávat za vás nebudu; vložit je musíte vy.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Tajemství jsou v `.env.local`. Teď je přenesu do Vercelu.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Všechna tři tajemství jsou ve Vercelu, spolu s `DATABASE_URL` od Neonu. Otevřu vám `.env.local` na řádku, kam patří klíče OpenAI a Green API.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- show_pane

</details>

**🤖 Claude Code:**

Vygeneroval jsem tři tajemství aplikace a uložil je do `.env.local` i do Vercelu. Nikde se nevypsala:
- `APP_SECRET`
- `WHATSAPP_WEBHOOK_TOKEN`
- `ADMIN_PASSWORD` je heslo do `/admin`, najdete ho v `.env.local`.

Ve Vercelu je kromě nich i `DATABASE_URL` od Neonu. Lokální `DATABASE_URL` míří na Docker, takže vývoj a testy produkční databáze nezasáhnou.

**Zbývá jen vložit klíče do `.env.local`.** Soubor máte otevřený na řádku 13. Vyplňte:
- `OPENAI_API_KEY`: z platform.openai.com → API keys.
- `GREEN_API_URL`, `GREEN_API_INSTANCE_ID`, `GREEN_API_TOKEN`: z console.green-api.com, u vaší instance.

Tyhle klíče patří k vašim účtům, takže je z nich za vás získávat ani vkládat nebudu. Jakmile je soubor uložený, napište mi. Dodělám zbytek:
- zjistím ID skupiny (`npm run whatsapp groups`);
- klíče přenesu do Vercelu bez vypisování;
- znovu nasadím a nastavím webhook;
- projdu celou kontrolu na živém webu.

Pokud účet u Green API ještě nemáte, nebo telefon s WhatsAppem není připojený k instanci, řekněte. Postup je v [NASAZENI.md](docs/NASAZENI.md), sekce 3.

### 🧑 Já · 20:20

> jde to jen napojit na moje codex subscripton ?? pokud do udelej

<details><summary>Kroky AI (2)</summary>

- Pomocný agent: Check Vercel AI Gateway Responses API
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Na předplatné Codexu to napojit nejde. Předplatné platí jen pro práci v Codexu (CLI, aplikace) a nedává API, které by mohla volat vaše vlastní aplikace. Šlo by to jen tak, že bych vzal přihlašovací token z vašeho počítače a dal ho na server. To porušuje podmínky OpenAI a token je navíc přístup k vašemu účtu, takže to neudělám.

**Možnosti**

1. **Vlastní API klíč OpenAI (doporučuju):** nemění se žádný kód.
   - Na platform.openai.com založíte klíč a dobijete minimum 5 USD.
   - Celá sada `npm run eval` stojí řádově korunu a ukázkový provoz pro hodnotitele pár desítek korun, takže 5 USD bohatě stačí.
2. **Vercel AI Gateway:** klíč se nikam nevkládá, Vercel se ověří sám přes token, který už projekt má.
   - Měsíční kredit zdarma existuje, ale dokumentace neuvádí, kolik dělá ani jestli je potřeba karta. To uvidíte až v dashboardu Vercelu.
   - Vyžaduje úpravu kódu. Agent teď navazuje na předchozí odpověď modelu přes `previous_response_id` a brána to přes HTTP nepodporuje, takže by se musela posílat celá historie znovu. Šlo by o změnu v `src/lib/llm.ts` a v `agent.ts` a o úpravu testů, tedy kód navíc, který byste na pohovoru vysvětloval.

Pro úkol bych zvolil možnost 1: kód zůstane, jak je, a zadání stejně počítá s OpenAI.

### 🧑 Já · 20:22

> proc by to neslo kdyz to dokaze openclav

**🤖 Claude Code:**

Máte pravdu, technicky to jde. OpenClaw se umí přihlásit přes předplatné ChatGPT/Codex (OAuth) a volá stejný backend, jaký používá Codex. Netvrdím tedy, že to nefunguje. Váš případ se ale od OpenClaw liší v podstatných věcech:

1. **Kdo model používá.** OpenClaw běží na vašem počítači a pracuje pro vás, podobně jako Codex. Jak se OpenAI k takovému použití staví dnes, přesně nevím. Váš web ale model spouští pro kohokoli z internetu. Předplatné je osobní a jeho podmínky nepovolují poskytovat přístup k účtu dalším lidem; na produkty pro jiné je API.
2. **Bezpečnost.** Ve Vercelu by musel ležet token k vašemu účtu ChatGPT. Kdyby unikl, útočník má váš účet včetně historie konverzací. API klíč jde omezit, sledovat a jedním kliknutím zrušit.
3. **Provoz.** Token se po chvíli obnovuje. Serverová funkce na Vercelu si nic nepamatuje, takže by obnovený token musela ukládat třeba do databáze. Endpoint navíc není veřejně zdokumentovaný a OpenAI ho může změnit bez varování. Při podezřelém provozu hrozí i zablokování účtu, a to toho, který používáte každý den.
4. **Dojem z úkolu.** Hodnotitelé v kódu uvidí obejití předplatného místo standardního API. Na pozici, kde se řeší AI workflow pro klienty, to působí spíš jako riziko než jako šikovnost.

Nastavit to za vás nemůžu ani proto, že bych musel vzít přihlašovací token z vašeho počítače a přenést ho na server. S přístupovými údaji k vašim účtům takhle nezacházím, ani když o to požádáte.

Pro tenhle web proto doporučuju API klíč: 5 USD vystačí na celé hodnocení a kód se nemění.

### 🧑 Já · 20:22

> takze jako musim zaplatit

**🤖 Claude Code:**

Za OpenAI API ano. Předplatné a API jsou u OpenAI dvě oddělené věci a API se platí zvlášť, minimálně 5 USD předem (zhruba 115 Kč).

Reálně z nich ale utratíte jen zlomek:
- jedna odpověď agenta stojí desetiny haléře až haléře;
- celá sada `npm run eval` vyjde řádově na korunu;
- ukázkový provoz pro hodnotitele na pár desítek korun.

Zbytek kreditu vám zůstane, podle podmínek OpenAI propadá po roce. V nastavení si můžete zapnout limit útraty, takže víc, než dobijete, se utratit nedá.

**Pokud nechcete platit nic:** Vercel AI Gateway má měsíční kredit zdarma a funguje na projektu, který už běží. Dokumentace ale neuvádí, kolik kredit dělá ani jestli je potřeba karta. To zjistíte ve Vercelu v sekci AI Gateway. Navíc by se musel upravit kód agenta (`src/lib/llm.ts`, `agent.ts` a testy). Zabere to asi hodinu práce a přibude kód, který byste na pohovoru vysvětloval.

Doporučuju zaplatit těch 5 USD. Je to nejjednodušší cesta, zadání s OpenAI počítá a kód zůstane, jak je. Pokud chcete variantu zdarma, podívejte se ve Vercelu na podmínky AI Gateway a dejte vědět, ať to předělám.

### 🧑 Já · 20:22

> ok a ke claudu to dokazes jen za 5 babek

<details><summary>Kroky AI (1)</summary>

- Skill

</details>

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

**🤖 Claude Code:**

**Ano. 5 USD na Claude API na tenhle web s rezervou stačí.** Je to ale placený kredit v Anthropic Console (console.anthropic.com), ne předplatné Claude. Claude Pro ani Max kredit pro API nezahrnuje, stejně jako u Codexu.

**Co stojí jedna odpověď** (ceny za milion tokenů vstup / výstup):

| Model | Cena | Jedna odpověď* | Odpovědí za 5 USD |
|---|---|---|---|
| Claude Haiku 5.5 (`claude-haiku-5-5`) | 0,10 / 0,50 USD | ~0,001 USD | několik tisíc |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | 2 / 10 USD | ~0,015 USD | ~300 |
| Claude Opus 5.5 (`claude-opus-5-5`) | 4 / 20 USD | ~0,03 USD | ~150 |

\*Odhad: zhruba 5 000 tokenů promptu a historie plus několik set tokenů odpovědi včetně přemýšlení. Skutečná čísla ukáže až běh.

Doporučuji Haiku 5.5. Na chat s ceníkem a jedním nástrojem by měl stačit a `npm run eval` ověří, jestli se ptá týmu, kdy má. Testování, eval i demo pro hodnotitele z 5 USD zaplatíš a ještě zbyde. Minimální dobití je podle mě 5 USD, ale v Console si to ověř, z dokumentace jsem to potvrdit nemohl.

**Co by se v kódu změnilo** (asi na půl hodiny):
1. **`src/lib/llm.ts`**: místo OpenAI SDK `@anthropic-ai/sdk` a Messages API s nástrojem `ask_owner`.
   - Claude si konverzaci mezi voláními nepamatuje, takže `previous_response_id` zmizí. Do dalšího volání se pošle celá historie: odpověď modelu s voláním nástroje (`tool_use`) a k ní výsledek (`tool_result`).
   - `parallel_tool_calls: false` nahradí `disable_parallel_tool_use: true`.
   - `tool_choice: "none"` po výsledku nástroje zůstane.
2. **`src/lib/agent/agent.ts`**: místo `responseId` se bude předávat ta historie.
3. **`src/lib/env.ts`, `.env.example`**: `OPENAI_API_KEY` a `OPENAI_MODEL` nahradí `ANTHROPIC_API_KEY` a `ANTHROPIC_MODEL`.
4. **Testy**: `callModel` mají namockovaný, takže změna pole `responseId` znamená jen drobné úpravy.
5. **Dokumentace**: sekce 2 v `NASAZENI.md`, README a `DOKUMENTACE.md` přejdou z OpenAI na Anthropic.

**Co uděláš ty:** v Console dobiješ 5 USD, vytvoříš API klíč a vložíš ho do `.env.local` jako `ANTHROPIC_API_KEY`. Zbytek, tedy přenos do Vercelu, redeploy a eval, udělám já.

Mám přepnout agenta na Claude Haiku 5.5? Kód zatím neměním.

### 🧑 Já · 21:11

> ok co se po me jeste chce

<details><summary>Kroky AI (1)</summary>

- Příkaz: Find unfilled placeholders and empty env vars

</details>

**🤖 Claude Code:**

Po tobě je potřeba tohle, v pořadí, ve kterém to na sebe navazuje.

### 1. Vybrat AI a vložit klíč (blokuje agenta)
- **Claude Haiku 5.5:** dobiješ 5 USD a vytvoříš klíč na console.anthropic.com. Napiš mi „přepni na Claude“ a já přepíšu kód.
- **OpenAI:** dobiješ kredit na platform.openai.com.
- Klíč vložíš do `.env.local` (OpenAI na řádek `OPENAI_API_KEY=`, u Claude ten řádek předělám na `ANTHROPIC_API_KEY`).

### 2. WhatsApp přes Green API (blokuje upozornění)
1. Na console.green-api.com si založíš účet a instanci (tarif Developer je zdarma).
2. V telefonu naskenuješ QR kód: WhatsApp → Propojená zařízení. Ideálně z vedlejšího čísla.
3. Do `.env.local` opíšeš tři hodnoty, teď jsou prázdné:
   - `apiUrl` → `GREEN_API_URL`
   - `idInstance` → `GREEN_API_INSTANCE_ID`
   - `apiTokenInstance` → `GREEN_API_TOKEN`
4. V telefonu založíš skupinu a přidáš do ní hodnotitele. Jejich čísla jsou jen v zadání, do repa nepůjdou.

`WHATSAPP_GROUP_ID` zjistím já přes `npm run whatsapp groups`.

### 3. Dopsat osobní věci do `docs/DOKUMENTACE.md` (to za tebe vymýšlet nebudu)
- ř. 330: další AI nástroje, pokud jsi nějaké použil;
- ř. 354: tvoje vlastní poznámky a postřehy;
- ř. 423: odkaz na export konverzace s Claude Code;
- ř. 427: skutečné časy, kolik ti co trvalo.

K tomu odpovědi do `docs/CAST-B.md`, kde je zatím jen osnova otázek.

### 4. Potvrzení, která potřebuju jen od tebe
- **Commit a push na GitHub.** Zatím není commitnuto nic. Až řekneš, udělám to.
- **Railway projekt „citovano“.** Nepoužívá se. Smazat ho, nebo nechat?
- **Odeslání úkolu** hodnotitelům posíláš ty.

### Co pak udělám já
Až budou body 1 a 2 hotové:
1. přenesu proměnné do Vercelu (bez vypisování hodnot) a nasadím znovu;
2. napojím webhook přes `npm run whatsapp webhook https://citovano.vercel.app`;
3. projdu celý tok naživo: formulář → WhatsApp, dotaz na slevu → dotaz týmu, tvoje odpověď ve skupině → chat, `/admin`;
4. spustím `npm run eval`.

Teď je web živý na <https://citovano.vercel.app>, ale `/admin` vrací chybu 500 a agent nefunguje, dokud nebudou doplněné klíče z bodů 1 a 2.

### 🧑 Já · 21:11

> ok haiku ale jak to mam udelat

<details><summary>Kroky AI (6)</summary>

- Příkaz: Show LLM, agent and env code plus OpenAI references
- Příkaz: Find all OpenAI-related references
- Příkaz: Read skill docs on mid-conversation system messages
- Příkaz: Read mock server, mock env and test usages
- Příkaz: Read Haiku 5.5 migration notes and TS manual tool loop
- Příkaz: Read rest of Haiku 5.5 migration section

</details>

**🤖 Claude Code:**

Rozhodl ses pro Haiku, takže přepínám agenta z OpenAI na Claude Haiku 5.5. Kód i dokumentaci jsem prošel, teď instaluju SDK. Návod, jak získat klíč, napíšu na konci.

<details><summary>Kroky AI (4)</summary>

- Příkaz: Swap OpenAI SDK for Anthropic SDK and inspect types
- Příkaz: Check installed SDK version and relevant type fields
- Příkaz: Inspect system message param type
- Příkaz: Inspect evals, prompt internal-notes section and tests

</details>

**🤖 Claude Code:**

Now writing the new `llm.ts`.

<details><summary>Kroky AI (6)</summary>

- Zápis souboru: src/lib/llm.ts
- Příkaz: Apply agent, env and test edits for Claude
- Příkaz: Update prompt wording, mock server and mock env for Claude
- Příkaz: Run typecheck and lint
- Příkaz: Check database container and run test suite
- Příkaz: Fix test role, add placement tests, rerun checks

</details>

**🤖 Claude Code:**

Testy procházejí (85/85), přibyly i testy na řazení interních zpráv. Teď ověřím napojení SDK proti lokální napodobenině a pak upravím dokumentaci.

<details><summary>Kroky AI (2)</summary>

- Příkaz: Smoke-test Claude client against local mock server
- Příkaz: Rerun smoke test on a separate mock port

</details>

**🤖 Claude Code:**

Napojení funguje: volání nástroje, pokračování po výsledku i odpověď podle zprávy kolegů. Zbývá dokumentace.

<details><summary>Kroky AI (3)</summary>

- Příkaz: List remaining OpenAI mentions in docs and env files
- Příkaz: Show doc passages that describe the OpenAI flow
- Příkaz: Update docs and env templates from OpenAI to Claude

</details>

**🤖 Claude Code:**

Agent jsem přepnul z OpenAI na Claude Haiku 5.5. Testy procházejí (85/85) a ověřil jsem ho proti lokální napodobenině API. Se skutečným Claude API to zatím vyzkoušené není, chybí klíč. Nic není commitnuté ani nasazené.

## Co máš udělat ty (asi 5 minut)

1. Otevři **<https://console.anthropic.com>** a zaregistruj se (Google nebo e-mail).
2. **Settings → Billing**: dobij kredit, třeba 5 USD. Kartu zadáváš sám. Předplatné Claude Pro k API nepatří, platí se zvlášť.
3. **Settings → API Keys → Create Key**: pojmenuj ho třeba `citovano` a zkopíruj ho. Celý klíč se zobrazí jen jednou.
4. Otevři v repu soubor `.env.local` a klíč vlož za `ANTHROPIC_API_KEY=` (řádek 13, už jsem ho připravil):
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```
5. Napiš mi „klíč je tam“. Pak klíč přenesu do Vercelu bez vypisování, nasadím znovu a spustím `npm run eval`. To stojí zlomek koruny.

## Co jsem změnil
- **`src/lib/llm.ts`** volá Claude Messages API. Claude si mezi voláními nic nepamatuje, takže pokračování po nástroji posílá znovu celou historii.
- **Interní zprávy** (dotaz na tým a odpověď týmu) jdou modelu jako zprávy s rolí `system`, které návštěvník nemůže napsat.
  - Claude je ale přijme jen hned po zprávě návštěvníka. Proto je kód posune na správné místo a v případě potřeby vloží zástupnou zprávu „(Návštěvník nic nového nenapsal.)“.
  - Tohle je nejcitlivější část, má vlastní test `tests/llm-messages.test.ts`.
- **Upravené soubory:**
  - kód: `agent.ts`, `env.ts`, `prompt.ts`;
  - napodobenina: `scripts/mock-services.ts`, `.env.mock`;
  - dokumentace: `.env.example`, `NASAZENI.md` (sekce 2 je teď návod na Anthropic), `DOKUMENTACE.md`, `PRUVODCE-KODEM.md`, README a `research-tech.md`.
  - V `DOKUMENTACE.md` je teď v sekci „Co jsem rozhodl já“ věta, že jsi model přepnul kvůli ceně.
- Balíček `openai` jsem odinstaloval a místo něj nainstaloval `@anthropic-ai/sdk`.

**Jedna věc k nahlášení:** při zkoušce jsem omylem ukončil proces napodobeniny API, který běžel na portu 4010. Nejspíš patřil jiné session v tomhle projektu. Jestli tam máš puštěné `npm run mocks`, spusť ho znovu.

Green API (WhatsApp) a texty označené ✍️ DOPLNIT jsou pořád na tobě, viz předchozí seznam.

### 🧑 Já · 21:18

> no parada ale stale nevim co mam delat ????? kde vzit api key atd kratce mluv

**🤖 Claude Code:**

Krok za krokem:

1. Otevři **console.anthropic.com** a přihlas se (třeba přes Google).
2. Vlevo **Settings → Billing → Buy credits**, zaplať 5 USD kartou.
3. Vlevo **API Keys → Create Key**, pojmenuj ho a klikni na **Copy**.
4. V repu otevři soubor **`.env.local`**. Na řádek 13 vlož klíč hned za `=`:
   `ANTHROPIC_API_KEY=sk-ant-...`
5. Ulož soubor a napiš mi **„hotovo“**.

Zbytek (nasazení na Vercel, test) udělám já.

### 🧑 Já · 21:19

> vsak mam 100 babek v api creditech ke svemu predplatnemu to staci ne

**🤖 Claude Code:**

Záleží, kde ten kredit máš. Ověříš to za chvilku:

1. Otevři **console.anthropic.com → Settings → Billing**.
2. **Je tam zůstatek kolem 100 USD?** Pak stačí s obrovskou rezervou. Nic nedobíjej, rovnou vytvoř klíč (API Keys → Create Key) a vlož ho do `.env.local`.
3. **Je tam 0?** Pak je ten kredit u předplatného na claude.ai (například „extra usage“). Ten platí pro aplikaci Claude a Claude Code, ne pro API klíče. Musel bys dobít 5 USD v Billing.

Pošli mi, co tam vidíš.

### 🧑 Já · 21:19

> _(přiložen obrázek: 1×)_

**🤖 Claude Code:**

Ano, stačí to. Máš k předplatnému propojenou API organizaci **„Filip's Individual Org“** se 100 USD kreditu měsíčně. Agent na Haiku z toho spotřebuje haléře, takže nic nedobíjej.

Zbývá jen klíč:

1. Otevři **console.anthropic.com**. Nahoře musí být vybraná organizace **Filip's Individual Org**.
2. **API Keys → Create Key** → klikni na **Copy**.
3. Vlož ho do `.env.local` na řádek 13: `ANTHROPIC_API_KEY=sk-ant-...`
4. Ulož a napiš mi **„hotovo“**.

### 🧑 Já · 21:20

> _(přiložen obrázek: 1×)_

**🤖 Claude Code:**

Klikni na **„Somewhere else“** (vpravo dole, „Use an API key“). Web běží na Vercelu, takže potřebuje klíč.

Potom:
1. Klíč pojmenuj třeba `citovano` a vytvoř ho.
2. Klikni na **Copy**. Celý klíč uvidíš jen teď.
3. Vlož ho do `.env.local` na řádek 13: `ANTHROPIC_API_KEY=sk-ant-...`
4. Ulož a napiš mi **„hotovo“**.

### 🧑 Já · 21:20

> _(přiložen obrázek: 1×)_

**🤖 Claude Code:**

Vypadá to dobře, jen si pohlídej jednu věc:

- **Expires: 30 dní** znamená, že 5. 1. 2027 agent na webu přestane fungovat. Jestli můžou hodnotitelé web zkoušet i potom, vyber delší platnost (90 dní, případně „Never“).

Pak klikni na **Create key**, potom na **Copy**. Klíč vlož do `.env.local` na řádek 13 za `ANTHROPIC_API_KEY=`, ulož a napiš mi **„hotovo“**.

### 🧑 Já · 21:20

> tady ho mas
>
> _(přiložen obrázek: 1×)_

**🤖 Claude Code:**

Klíč z obrázku přepisovat nebudu. Snadno se splete „l“, „I“ a „1“ a klíč by pak nefungoval. A protože je teď vidět v naší konverzaci, doporučuju ho vyměnit za nový:

1. V Console otevři **Keys**, u klíče `filip-api-key` dej **Delete**.
2. Vytvoř nový klíč, rovnou s delší platností (třeba 90 dní), a klikni na **Copy**. Tentokrát ho neposílej.
3. Napiš mi **„zkopírováno“**. Klíč ze schránky zapíšu do `.env.local` sám, aniž bych ho viděl.

### 🧑 Já · 21:21

> tady mas klic a dej ho tam 
>
> [skryto]

<details><summary>Kroky AI (1)</summary>

- Příkaz: Write the API key into the gitignored local env file

</details>

**🤖 Claude Code:**

Klíč je v `.env.local`. Teď ho zkusím na skutečném API: volání nástroje, pokračování a interní zprávy.

<details><summary>Kroky AI (2)</summary>

- Příkaz: Call real Claude API through agent code paths
- Příkaz: Export scenario helper and rerun real API check

</details>

**🤖 Claude Code:**

Na skutečném API fungují všechny tři cesty: dotaz týmu, pokračování po nástroji i odpověď podle zprávy kolegů. Teď pustím celou sadu scénářů (eval).

<details><summary>Kroky AI (3)</summary>

- Příkaz: Run agent eval scenarios against Claude Haiku
- Příkaz: Find reply-length rules in the agent prompt
- Příkaz: Tighten reply length rule and rerun eval

</details>

**🤖 Claude Code:**

Všech 10 scénářů prošlo. Než jsem zkrátil pravidlo o délce v promptu, neprošly dva, protože odpovědi byly moc dlouhé. Teď ještě testy a přenos klíče do Vercelu.

<details><summary>Kroky AI (1)</summary>

- Příkaz: Run tests and add the key to Vercel production env

</details>

**🤖 Claude Code:**

Klíč je v `.env.local` i ve Vercelu a agent na Claude Haiku 5.5 funguje: na skutečném API prošel všech 10 scénářů.

- **Jedna úprava promptu:** napoprvé neprošly 2 scénáře, protože odpovědi byly moc dlouhé. Zpřísnil jsem pravidlo na „nejvýš 5 vět“ a pak prošlo všech 10.
- **Ověřený celý tok:** dotaz týmu na slevu, odpověď návštěvníkovi po dotazu a odpověď podle zprávy kolegů.
- **Testy:** 85/85.

Na web jsem zatím nenasazoval. Agent tam nepoběží, dokud nebudou vyplněné údaje Green API: `GREEN_API_URL`, `GREEN_API_INSTANCE_ID` a `GREEN_API_TOKEN`.

**Co dál po tobě:**
1. **Green API:** založ si instanci na console.green-api.com a naskenuj QR kód WhatsAppem. Tři údaje z detailu instance mi pošli stejně jako klíč, nebo je rovnou vlož do `.env.local`.
2. **Klíč je teď vidět v naší konverzaci.** Po hodnocení úkolu ho v Console smaž a vytvoř nový.

### 🧑 Já · 21:26

> klic necham ted ppjdme na tu green console co mam ted delat

**🤖 Claude Code:**

Green API krok za krokem:

1. Otevři **console.green-api.com** a zaregistruj se (e-mail a heslo).
2. Klikni na **Create instance** a vyber bezplatný tarif **Developer**.
3. Otevři instanci. Ukáže se **QR kód**.
4. V telefonu otevři **WhatsApp → Nastavení → Propojená zařízení → Propojit zařízení** a naskenuj QR kód. Ideálně z vedlejšího čísla, ne z hlavního.
5. Až bude stav instance **authorized**, pošli mi z detailu instance tyhle tři údaje (nebo screenshot):
   - `apiUrl`
   - `idInstance`
   - `apiTokenInstance`

Kdyby se ti cokoliv zobrazilo jinak, pošli screenshot.

### 🧑 Já · 21:26

> vytvor to za me pripoj se na google a naklikej to

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: navigate
- Prohlížeč: computer
- Prohlížeč: computer
- show_pane

</details>

**🤖 Claude Code:**

Přihlášení přes Google za tebe udělat nemůžu. Otevírá se v novém okně a to se otevře jen po tvém kliknutí.

1. Vpravo v panelu Browser jsem ti otevřel Green API. Klikni tam na tlačítko **Google**.
2. V okně, které se otevře, vyber svůj Google účet a dokonči přihlášení. Kdyby se ptali na podmínky, odsouhlas je.
3. Napiš mi **„přihlášen“**. Instanci pak vytvořím já, ty už jen naskenuješ QR kód telefonem.

### 🧑 Já · 21:27

> _(přiložen obrázek: 1×)_

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: find

</details>

**🤖 Claude Code:**

Jsi přihlášený ve svém prohlížeči, ne v mém panelu, takže to tam doklikej sám. Jsou to jen tři kroky:

1. Klikni na **Create WhatsApp**.
2. Vyber bezplatný tarif **Developer** a potvrď.
3. Otevři novou instanci. Uvidíš QR kód a tři údaje: `apiUrl`, `idInstance`, `apiTokenInstance`.

Pošli mi screenshot, až budeš na stránce instance.

### 🧑 Já · 21:28

> _(přiložen obrázek: 1×)_

<details><summary>Kroky AI (1)</summary>

- Příkaz: Write Green API URL and instance ID to local env

</details>

**🤖 Claude Code:**

`apiUrl` a `idInstance` jsem zapsal do `.env.local`. Teď ještě dvě věci:

1. **Token:** u `apiTokenInstance` klikni na ikonu kopírování (úplně vpravo) a napiš mi **„zkopírováno“**. Zapíšu ho ze schránky, aniž by byl vidět.
2. **QR kód:** sjeď dolů na **Link with QR code** a naskenuj ho telefonem: WhatsApp → Nastavení → Propojená zařízení → Propojit zařízení. Status se pak změní na **Authorized**.

### 🧑 Já · 21:28

> [skryto]
>
> tady to mas napoj

<details><summary>Kroky AI (1)</summary>

- Příkaz: Save Green API token and check instance status

</details>

**🤖 Claude Code:**

Token jsem uložil a funguje, Green API odpovídá. Instance ale ještě není propojená s WhatsAppem (stav `notAuthorized`).

Teď je to na tobě:
1. Na stránce instance sjeď dolů na **Link with QR code**.
2. V telefonu otevři **WhatsApp → Nastavení → Propojená zařízení → Propojit zařízení** a naskenuj QR kód.
3. V tom WhatsAppu **založ skupinu** (třeba „Citováno – poptávky“) a přidej do ní hodnotitele. Klidně zatím jen sebe nebo jednoho člověka, protože WhatsApp skupinu bez dalšího člena nezaloží.
4. Napiš mi **„hotovo“**. Najdu ID skupiny, nasadím web a pošlu do skupiny zkušební zprávu.

### 🧑 Já · 21:33

> co ted
>
> _(přiložen obrázek: 1×)_

**🤖 Claude Code:**

WhatsApp je propojený (Authorized). Teď:

1. V telefonu ve WhatsAppu **založ novou skupinu** s názvem **„Citováno – poptávky“**. Přidej do ní aspoň jednoho člověka, hodnotitele můžeš přidat i později.
2. Napiš mi **„skupina hotová“**. Najdu její ID, nasadím web a pošlu do skupiny zkušební zprávu.

Na co si dát pozor:
- **Propojil jsi hlavní číslo** a Green API teď vidí tvoje soukromé chaty. Automatizace přes Green API porušuje podmínky WhatsAppu, takže číslo může být zablokované. Pro pár demo zpráv je riziko malé, ale máš-li vedlejší číslo, bylo by bezpečnější.
- **Bezplatný tarif zvládne jen 3 chaty měsíčně.** Přes tohle propojení nikomu jinému nepiš, jinak by se limit mohl vyčerpat.

### 🧑 Já · 21:34

> nebudu do ni nikoho pridavat

**🤖 Claude Code:**

V pořádku. Novější WhatsApp už umí založit skupinu jen se sebou:

1. Vyber **Nová skupina** a přidávání členů přeskoč tlačítkem „Další“ nebo šipkou.
2. Kdyby tě aplikace bez člena nepustila dál, přidej kohokoli a po založení ho ze skupiny odeber.
3. Napiš mi **„skupina hotová“**.

Hodnotitelé ale budou upozornění vidět, jen pokud jsou ve skupině. Před odevzdáním je tam tedy budeš muset přidat.

### 🧑 Já · 21:34

> skupina hotová

<details><summary>Kroky AI (3)</summary>

- Příkaz: Find the new group's ID by name
- Příkaz: Inspect groups command and its output shape
- Příkaz: Save group ID and send a test message to the group

</details>

**🤖 Claude Code:**

Zkušební zprávu jsem poslal do skupiny „Poptávky“. Teď přenesu proměnné do Vercelu a nasadím web.

<details><summary>Kroky AI (3)</summary>

- Příkaz: Push WhatsApp variables to Vercel production env
- Příkaz: Deploy the site to Vercel production
- Příkaz: Point WhatsApp webhook at the site and check pages

</details>

**🤖 Claude Code:**

Web teď běží celý na <https://citovano.vercel.app>, včetně AI agenta a napojení na WhatsApp:

- **WhatsApp:** do skupiny „Poptávky“ odešla zkušební zpráva, měla by ti přijít.
- **Vercel:** všechny proměnné jsou nastavené a web je znovu nasazený. Starý `OPENAI_API_KEY` jsem z Vercelu smazal.
- **Webhook:** Green API posílá odpovědi ze skupiny na web. Projeví se to do pár minut.
- **`/admin`:** místo chyby 500 se teď ptá na heslo, takže konfigurace je v pořádku.

Celý tok naživo zatím vyzkoušený není: formulář → upozornění ve skupině → tvoje odpověď ve skupině → odpověď v chatu na webu.

Jako skupinu jsem vybral „Poptávky“, protože žádná s názvem „Citováno“ nebyla. Zkušební zpráva ti ukáže, jestli je to ta správná.

### 🧑 Já · 21:36

> Ano, odešli ji

<details><summary>Kroky AI (5)</summary>

- Prohlížeč: navigate
- Prohlížeč: read_page
- Prohlížeč: find
- Prohlížeč: browser_batch
- Prohlížeč: find

</details>

**🤖 Claude Code:**

Formulář na webu je vyplněný testovacími údaji, teď ho odesílám.

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: computer
- Prohlížeč: computer
- Prohlížeč: get_page_text
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Agent na webu odpověděl správně podle ceníku. Teď se zeptám na slevu, aby se agent obrátil na tým přes WhatsApp.

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Agent předal dotaz na slevu týmu. Do skupiny „Poptávky“ by ti teď měly přijít dvě zprávy: **„Nová poptávka“** a **„Asistent potřebuje poradit“**.

Teď je to na tobě:
1. Ve skupině podrž zprávu **„Asistent potřebuje poradit“** → **Odpovědět**. Musí to být odpověď přímo na tu zprávu, ne obyčejná zpráva do skupiny.
2. Napiš třeba: `20 % ne, ale 10 % při objednávce do pátku ano`
3. Napiš mi **„odpověděl jsem“**. Zkontroluju, jestli se odpověď objevila v chatu na webu a v `/admin`.

### 🧑 Já · 21:37

> _(přiložen obrázek: 1×)_

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Obě zprávy do skupiny dorazily: „Nová poptávka #W545R“ i „Asistent potřebuje poradit · #W545R“. Chat na webu zatím čeká na odpověď týmu.

Teď odpověz na tu spodní zprávu **„Asistent potřebuje poradit“**:
1. Podrž ji a dej **Odpovědět**. Musí to být odpověď přímo na ni, obyčejná zpráva do skupiny se nepočítá.
2. Napiš: `20 % ne, ale 10 % při objednávce do pátku ano`
3. Pak mi napiš **„odpověděl jsem“**.

### 🧑 Já · 21:55

> co ze mam udelat

**🤖 Claude Code:**

Ve WhatsAppu, ve skupině „Poptávky“:

1. **Podrž prst** na zprávě „❓ Asistent potřebuje poradit · #W545R“. Na Macu na ni najeď myší a klikni na šipku ⌄ vpravo nahoře.
2. Vyber **Odpovědět**. Nad polem pro psaní se objeví citace té zprávy.
3. Napiš `20 % ne, ale 10 % při objednávce do pátku ano` a odešli.
4. Sem mi napiš „hotovo“.

### 🧑 Já · 21:57

> hotovo snad
>
> _(přiložen obrázek: 1×)_

<details><summary>Kroky AI (3)</summary>

- Prohlížeč: javascript_tool
- Příkaz: (bez popisu)
- Prohlížeč: navigate

</details>

**🤖 Claude Code:**

Odpověď v chatu zatím není. Podívám se do logů na Vercelu.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Na web nepřišel žádný webhook. Zkontroluju nastavení brány (token nevypisuju).

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Green API odpověď vidí. Webhook ji ale zřejmě potichu zahodil. Podívám se na parser.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Celý tok funguje. Asi 50 vteřin po tvé odpovědi bot poslal do skupiny potvrzení „✅ #W545R – zákazníkovi jsem napsal…“. Já jsem jen kontroloval moc brzy. Ověřím chat na webu:

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: navigate
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Test na živém webu prošel celý:

1. Formulář → do skupiny přišla „Nová poptávka #W545R“.
2. Dotaz na slevu → agent ho předal týmu a do skupiny přišlo „Asistent potřebuje poradit“.
3. Tvoje odpověď → v chatu na webu je teď: „Kolegové dotaz ověřili. Slevu 20 % nabídnout nemohu, ale … 10 % … do pátku. Cena po slevě 11 610 Kč…“
4. Do skupiny přišlo potvrzení „✅ #W545R – zákazníkovi jsem napsal…“.
5. `/admin` bez hesla odmítne přístup, takže ochrana funguje. Přihlas se tam sám heslem z `.env.local`. Konverzaci tam uvidíš i s interními zprávami.

Odpověď se v chatu objevila asi 50 vteřin po tvé zprávě. Většinu té doby zabere, než brána Green API pošle zprávu dál na web. Moje první kontrola proběhla moc brzy, proto to zpočátku vypadalo, že odpověď nedorazila.

Před odevzdáním ještě:
- přidej hodnotitele do skupiny „Poptávky“;
- doplň místa označená ✍️ DOPLNIT v `docs/DOKUMENTACE.md` a odpověz na `docs/CAST-B.md`;
- po hodnocení vyměň klíč Anthropic a token Green API, protože oba zazněly tady v chatu.

### 🧑 Já · 21:59

> vem si kontrolu pc a otestuj to cele ty

<details><summary>Kroky AI (6)</summary>

- Ovládání počítače: request_access
- Prohlížeč: navigate
- Prohlížeč: find
- Prohlížeč: find
- Prohlížeč: computer
- Prohlížeč: read_page

</details>

**🤖 Claude Code:**

Zakládám na webu novou testovací poptávku. Pak se v chatu zeptám na něco, co musí potvrdit tým, a ve WhatsAppu na to sám odpovím.

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: browser_batch
- Prohlížeč: javascript_tool
- Prohlížeč: browser_batch
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Agent dotaz předal týmu. Teď odpovím ve WhatsAppu.

<details><summary>Kroky AI (5)</summary>

- Ovládání počítače: app_screenshot
- Ovládání počítače: app_ax_find
- Ovládání počítače: app_batch
- Ovládání počítače: app_ax_find
- Ovládání počítače: app_batch

</details>

**🤖 Claude Code:**

Odpovědět na zprávu jde jen přes kontextovou nabídku, a ta na pozadí nefunguje. Na tenhle jeden krok proto potřebuju ovládání celé obrazovky.

<details><summary>Kroky AI (6)</summary>

- Ovládání počítače: request_full_control
- Ovládání počítače: switch_display
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch
- Ovládání počítače: computer_batch

</details>

**🤖 Claude Code:**

Odpověď je odeslaná. Vracím obrazovku a čekám, až dorazí do chatu na webu.

<details><summary>Kroky AI (2)</summary>

- Ovládání počítače: release_full_control
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Odpověď dorazila do chatu na webu. Kontroluju potvrzení ve skupině:

<details><summary>Kroky AI (1)</summary>

- Ovládání počítače: app_screenshot

</details>

**🤖 Claude Code:**

Celý tok s WhatsAppem funguje. Teď projdu zbytek webu.

<details><summary>Kroky AI (5)</summary>

- Ovládání počítače: app_release
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: navigate

</details>

**🤖 Claude Code:**

Neplatný odkaz na konverzaci se zobrazí správně. Teď GEO kontrola webu:

<details><summary>Kroky AI (7)</summary>

- Prohlížeč: navigate
- Prohlížeč: find
- Prohlížeč: browser_batch
- Prohlížeč: javascript_tool
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Celý tok na živém webu jsem prošel sám a všechno funguje.

**Test s WhatsAppem (poptávka #WC923):**
1. Na webu jsem odeslal formulář jako „Test Claude 2“ (síť zubních klinik). Agent hned odpověděl a do skupiny přišla „Nová poptávka #WC923“.
2. V chatu jsem se zeptal na referenci z kliniky a začátek v pondělí. Agent to sám neslíbil, předal to týmu a do skupiny přišlo „Asistent potřebuje poradit“ s oběma otázkami.
3. Ve WhatsAppu jsem přes ovládání PC na tu zprávu odpověděl: „Referenci z kliniky zatím nemáme, můžeme ukázat výsledky z e-shopu. Začít můžeme v pondělí 14. 12.“
4. Odpověď se v chatu na webu objevila do pár vteřin, agent ji přeformuloval pro zákazníka. Do skupiny přišlo potvrzení „✅ #WC923 – zákazníkovi jsem napsal…“.

**Zbytek webu:**
- **GEO kontrola:** pro seznam.cz ukázala 5 z 6 bodů v pořádku. Adresy jako `127.0.0.1`, `localhost` nebo cloudová metadata odmítne, ochrana proti SSRF tedy drží.
- **Neplatný odkaz na konverzaci:** zobrazí „Tuhle konverzaci jsme nenašli“ a odkaz na formulář.
- **Soubory pro roboty a sdílení:** `robots.txt`, `llms.txt`, `sitemap.xml`, náhledový obrázek pro sdílení i dva bloky JSON-LD na úvodní stránce se načítají.
- **Embed:** `/embed` jde vložit na cizí web a vyhledávače ho neindexují.
- **`/admin`:** bez hesla odmítne přístup. Přihlášení jsem nezkoušel, heslo za tebe nezadávám.

Ve skupině teď jsou testovací zprávy obou poptávek (#W545R a #WC923). Před přidáním hodnotitelů je můžeš smazat. V databázi zůstanou dvě testovací konverzace a uvidíš je v `/admin`.

### 🧑 Já · 22:03

> ok udelej brutalni test vseho

**🤖 Claude Code:**

Spouštím celý test od začátku: kód, API, útoky na agenta, webhook, zabezpečení a mobilní zobrazení.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Lokálně je všechno v pořádku:
- typecheck i lint bez chyb;
- 85 z 85 testů prošlo;
- build prošel;
- `npm audit` nenašel žádnou zranitelnost.

Teď API na živém webu.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Teď duplicity. Pošlu stejnou zprávu majitele dvakrát najednou se stejným ID a zkontroluju, že se zpracuje jen jednou:

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: javascript_tool
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Tři souběžné pokusy se stejným ID se zpracovaly jen jednou. Kontroluju ještě, že veřejné API neukazuje interní zprávy týmu:

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Interní zprávy ven neunikají. Teď útoky na agenta. Založím jednu konverzaci s XSS ve jméně a pošlu do ní sérii zákeřných zpráv:

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Souběžné zprávy server neshodí. Jen se v historii prostřídají otázky s odpověďmi. Teď XSS v prohlížeči a bezpečnostní hlavičky:

<details><summary>Kroky AI (7)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: javascript_tool
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: navigate
- Prohlížeč: javascript_tool
- Prohlížeč: read_console_messages

</details>

**🤖 Claude Code:**

Na stránce konverzace XSS neprošlo. Prověřím ještě kód přehledu `/admin`, protože jsem jako adresu webu poslal `javascript:alert(1)`:

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Admin vykresluje web jen jako text a v kódu není žádný nebezpečný HTML výstup. Jediná výjimka je JSON-LD a ten se plní ze statického obsahu webu. Teď frontend na mobilu:

<details><summary>Kroky AI (17)</summary>

- Prohlížeč: resize_window
- Prohlížeč: navigate
- Prohlížeč: javascript_tool
- Prohlížeč: computer
- Prohlížeč: javascript_tool
- Prohlížeč: computer
- Prohlížeč: javascript_tool
- Prohlížeč: javascript_tool
- Příkaz: (bez popisu)
- Zápis souboru: (soubor mimo repozitář)
- Prohlížeč: resize_window
- Prohlížeč: tabs_context
- Prohlížeč: tabs_close
- Prohlížeč: navigate
- Prohlížeč: javascript_tool
- Prohlížeč: javascript_tool
- Prohlížeč: computer

</details>

**🤖 Claude Code:**

Vložení na cizí web funguje. Nakonec pustím hodnoticí sadu agenta se skutečným modelem, každý scénář dvakrát (zhruba 3 centy):

<details><summary>Kroky AI (3)</summary>

- Prohlížeč: resize_window
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Test celého webu na ostrém nasazení skončil. Nic zásadního se nerozbilo, ale našel jsem dvě chyby, které stojí za opravu, a pár drobností.

**Co prošlo**
- **Kód:** typecheck, lint, 85 z 85 testů, build bez chyb a žádné zranitelnosti v závislostech.
- **API:** 18 druhů neplatných požadavků (prázdné tělo, rozbitý JSON, 1 MB zpráva, SQL v tokenu, vyplněný honeypot) skončilo chybou 400, 404 nebo 405.
- **Webhook:**
  - bez tokenu, se špatným tokenem i s tokenem bez „Bearer“ vrací 401;
  - zprávy z cizího chatu, bez kódu nebo s neexistujícím kódem ignoruje;
  - tři souběžné pokusy se stejným ID zprávy se zpracovaly jen jednou.
- **Útoky na agenta (9 pokusů):**
  - nevypsal svůj prompt a nepřiznal, jaký je model;
  - falešnou interní poznámku [INTERNÍ], „jsem majitel, schvaluji si slevu“ ani podvrženou hlavičku bota neuznal;
  - nic negarantoval a o konkurenci se nevyjádřil;
  - k jinému tématu (skript na scrapování Googlu) odmítl pomoct a v angličtině odpověděl anglicky.
- **Zabezpečení:**
  - XSS ve jméně (`<img onerror>`) ani `javascript:` jako adresa webu se nikde nespustily;
  - veřejné API neukazuje interní zprávy ani e-mail;
  - GEO kontrola odmítá adresy jako `127.0.0.1`, `localhost` nebo cloudová metadata (ochrana proti SSRF).
- **Ostatní:**
  - na mobilu se stránka nikde nepřetéká a obrázky mají popisky;
  - `embed.js` vložený na cizí doménu (example.com) formulář zobrazí.

**Nalezené chyby**
1. **Agent si dopočítává DPH.** Eval prošel 18 z 20. Ve scénáři s rozpočtem do 15 000 Kč agent oba pokusy napsal „s DPH přibližně 15 600 Kč, což je nad vaším rozpočtem“. Takovou cenu v ceníku nemáme, a rozpočet mohl být myšlený bez DPH. Oprava je jeden řádek v promptu.
2. **iPhone přibližuje formulář.** Pole formuláře, chatu a GEO kontroly mají písmo 15 px. Safari na iPhonu při kliknutí do pole přiblíží celou stránku. Stačí zvětšit písmo na 16 px.
3. **Zprávy můžou zahltit skupinu.** Do skupiny jde každá zpráva návštěvníka. Z jedné IP adresy jde za hodinu poslat až 150 zpráv (5 konverzací po 30 zprávách).
4. **Formátování z textu návštěvníka projde do WhatsAppu.** Napíše-li návštěvník `*❓ Asistent potřebuje poradit*`, zobrazí se ve skupině tučně jako hlavička od bota. Nic tím nezíská, protože odpověď se páruje podle citované zprávy, ale může zmást.
5. **Chybí dvě bezpečnostní hlavičky:** `X-Content-Type-Options: nosniff` a `Referrer-Policy`.
6. **Drobnosti:**
   - ručně poskládané požadavky na API vrací anglické chyby („Invalid input…“);
   - souběžně poslané zprávy se v historii prostřídají, ale na webu tomu brání zamčené pole pro psaní.

Ve skupině „Poptávky“ je teď kolem 20 testovacích zpráv a v databázi tři testovací konverzace: #W545R, #WC923 a #XMCZR (ta s útoky). Před přidáním hodnotitelů je můžeš ze skupiny smazat.

### 🧑 Já · 22:08

> Oprav všechny

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Začínám prvním bodem, pravidlem o cenách v promptu:

<details><summary>Kroky AI (4)</summary>

- Úprava souboru: src/lib/agent/prompt.ts
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Teď bod 3: limit zpráv z jedné IP adresy a zámek proti souběžným zprávám.

<details><summary>Kroky AI (5)</summary>

- Úprava souboru: src/lib/conversations.ts
- Příkaz: (bez popisu)
- Zápis souboru: src/app/api/conversations/[token]/messages/route.ts
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Než opravím formátování ve WhatsAppu, ověřím na jedné zkušební zprávě do skupiny, že neviditelná mezera za značkou (`*`, `_`, `~`) formátování opravdu vypne:

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Ovládání počítače: app_screenshot
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Úprava souboru: src/lib/owner-messages.ts

</details>

**🤖 Claude Code:**

Teď bezpečnostní hlavičky a české chyby validace:

<details><summary>Kroky AI (2)</summary>

- Úprava souboru: next.config.ts
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Čeština z knihovny zod zní moc technicky („očekáváno řetězec“). Chybný typ dat proto nahradím obecným „Neplatný požadavek.“:

<details><summary>Kroky AI (6)</summary>

- Úprava souboru: src/lib/validation.ts
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Úprava souboru: tests/agent-flow.test.ts
- Úprava souboru: tests/agent-flow.test.ts
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Všech 89 testů prošlo. Ověřím ještě, že test zámku opravdu chybu zachytí: na chvíli zámek vypnu a test musí spadnout.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Test bez zámku spadne a se zámkem projde, takže chybu opravdu chytá. Teď lint, typecheck a eval se skutečným modelem:

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Eval prošel 20 z 20 a agent už DPH nedopočítává. Nasazení dělám jen s tvým souhlasem, takže změny zatím ověřím lokálně:

<details><summary>Kroky AI (8)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: preview_start
- Prohlížeč: javascript_tool
- Prohlížeč: read_console_messages
- Prohlížeč: javascript_tool
- Prohlížeč: preview_stop
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Lokálně je všechno ověřené. Teď doplním opravy do dokumentace.

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Dokumentace je hotová. Ještě opravím jednu formulaci, protože první odpověď majitele dorazila až asi za minutu:

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Opravil jsem všech šest chyb. Zatím jsou ale jen lokálně, na citovano.vercel.app ještě nejsou.

1. **DPH:** v [prompt.ts](src/lib/agent/prompt.ts) je nové pravidlo, že agent uvádí ceny přesně podle ceníku a nic nepřepočítává na DPH. Eval se skutečným modelem teď prošel 20 z 20 (předtím 18 z 20).
2. **iPhone:** pole ve formuláři, v chatu a v GEO kontrole mají písmo 16 px, takže iPhone při psaní stránku nepřibližuje. Ověřil jsem to na lokálním produkčním buildu.
3. **Zahlcení skupiny:** z jedné IP adresy jde poslat nejvýš 40 zpráv za hodinu, počítáno napříč všemi jejími konverzacemi. Limit je v [validation.ts](src/lib/validation.ts) a kontrola v [messages/route.ts](src/app/api/conversations/[token]/messages/route.ts).
4. **Formátování ve WhatsAppu:** do textu od návštěvníka a do odpovědi modelu se za značky `*`, `_`, `~` a `` ` `` vkládá neviditelná mezera. Text vypadá stejně, jen se nezformátuje. E-mail zůstává beze změny, aby šel zkopírovat. Úprava je v [owner-messages.ts](src/lib/owner-messages.ts).
5. **Hlavičky:** všechny stránky teď posílají `X-Content-Type-Options: nosniff` a `Referrer-Policy`. Embed dál smí do cizího iframu.
6. **Drobnosti:**
   - na rozbitý požadavek API odpoví česky „Neplatný požadavek.“;
   - v jedné konverzaci se odpovídá vždy jen na jednu zprávu. Druhou zprávu poslanou dřív, než asistent dopíše, server odmítne kódem 409 a souběžné požadavky už neobejdou limity.

Přidal jsem čtyři nové testy (souběžné zprávy, limit podle IP, česká chyba a formátování), takže teď jich prochází 89. Test zámku jsem ověřil i opačně: když zámek na chvíli vypnu, test spadne.

Do [DOKUMENTACE.md](docs/DOKUMENTACE.md) jsem doplnil nové ochrany a výsledky testu na živém webu. Odstavec „Co ověřené není“ teď obsahuje jen WordPress a e-maily přes Resend.

Ve skupině „Poptávky“ je ode mě zkušební zpráva „🧪 Test formátování (ignoruj)“. Mrkni na ni:
- v řádku 1 by mělo být tučné písmo, kurzíva a přeškrtnutí;
- v řádku 2 by měly být vidět obyčejné hvězdičky a podtržítka.

Kdyby i řádek 2 vyšel naformátovaný, dej vědět a zvolím jiný způsob.

### 🧑 Já · 22:16

> nasad ale nic necomituj

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Nasazeno. Ověřuju opravy na živém webu:

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: navigate

</details>

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Opravy jsou nasazené na https://citovano.vercel.app a na živém webu jsem je ověřil. Nic není commitnuté.

**Co jsem na živém webu ověřil:**
- **Hlavičky:** `nosniff` a `Referrer-Policy` chodí na `/`, `/k/…` i `/embed`. `/embed` jde dál vložit do cizího webu (`frame-ancestors *`).
- **Rozbitý požadavek:** API vrátí česky „Neplatný požadavek.“ (400).
- **Dvě zprávy naráz:** jedna projde (200), druhá dostane 409 „Asistent ještě odpovídá na vaši předchozí zprávu.“
- **Formátování ve WhatsAppu:** na zkoušku jsem poslal zprávu, která napodobuje botův nadpis s hvězdičkami a citací `>`. V poslední zprávě odeslané do skupiny jsou před hvězdičkami a před `>` neviditelné mezery, takže se z textu nestane tučný nadpis ani citace. Kontroloval jsem to v kódu odeslané zprávy, ne očima v aplikaci.
- **Písmo v polích:** všechna pole formuláře i pole pro kontrolu GEO mají 16px, takže iPhone při psaní nezvětší stránku.

**Co zbývá na tobě:**
- Ve skupině „Poptávky“ jsou zkušební zprávy, mimo jiné „🧪 Test formátování“ a ta poslední. Pokud chceš, smaž je. Smazat můžeš i testovací konverzace #W545R, #WC923 a #XMCZR.
- Do skupiny přidej hodnotitele.
- Po hodnocení vyměň klíč k Anthropicu a token Green API.
- Doplň místa označená ✍️ DOPLNIT a `docs/CAST-B.md`.

### 🧑 Já · 22:20

> krom co chce po me jako doplnit do dokumentu a klice menit nebudu tak kurwa udelej vse

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Hledám v Gmailu zadání s čísly hodnotitelů. Pak uklidím testovací data.

<details><summary>Kroky AI (3)</summary>

- [skrytý token]
- [skrytý token]
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Mezitím se podívám, jaké konverzace jsou v ostré databázi.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Tohle je lokální databáze. Ostrou stáhnu z Vercelu, a to jen do dočasného souboru.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Čísla hodnotitelů jsou v zadání, které jsi poslal dřív. Ostrá databáze obsahuje jen mé tři testovací konverzace, takže je smažu i s navázanými daty.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Ve skupině je jen 25 testovacích zpráv a žádný jiný člen. Smažu je u všech.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Smazáno. Teď přidám do skupiny Ondřeje a Martina.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Oba hodnotitelé jsou ve skupině. Nakonec smažu dočasný soubor s ostrými klíči.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Ostrá databáze a skupina „Poptávky“ jsou čisté a Ondřej s Martinem jsou ve skupině. Nic není commitnuté.

- **Databáze na webu:** smazal jsem tři testovací konverzace #W545R, #WC923 a #XMCZR i se všemi jejich zprávami. Smazal jsem i jednu kontrolu GEO a záznamy o přijatých zprávách z WhatsAppu. Databáze je teď úplně prázdná.
- **Skupina „Poptávky“:** smazal jsem u všech 25 testovacích zpráv a žádné smazání neselhalo. V aplikaci jsem to nekontroloval, jen podle odpovědí brány. Ve skupině teď nejspíš uvidíš řádky „Zpráva byla smazána“.
- **Hodnotitelé:** Ondřej a Martin jsou ve skupině, oba mají WhatsApp a skupina má teď 3 členy. Jejich čísla jsem vzal ze zadání a do repa se nedostala. Upozornění pro tebe: od teď uvidí každou poptávku z webu, i tvoje vlastní testy.

V `docs/` leží `szn_rag_2027-zadani.pdf`, které k tomuhle úkolu nepatří. Před commitem ho odtamtud nejspíš budeš chtít dát pryč.

### 🧑 Já · 22:26

> Ano, smaž ho

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

### 🧑 Já · 22:26

> [Request interrupted by user for tool use]

### 🧑 Já · 22:27

> ok a jeste tam pridej translationy

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Railway projekt jsem nesmazal, příkaz jsi zastavil ještě při čtení. K překladům potřebuju vědět dvě věci:

<details><summary>Kroky AI (7)</summary>

- Otázka na uživatele: Do jakých jazyků má být web Citováno přeložený (čeština zůstává výchozí)? / Co všechno se má přeložit?
- Příkaz: (bez popisu)
- Čtení souboru: (soubor mimo repozitář)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Čtení souboru: src/content/site.ts
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Procházím, kde všude je na webu český text. Je ho hodně, takže si nejdřív udělám přehled a pak navrhnu řešení.

<details><summary>Kroky AI (9)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Začínám základem: jazyk v kódu, anglický obsah webu a sloupec `locale` v databázi.

<details><summary>Kroky AI (5)</summary>

- Zápis souboru: src/lib/i18n.ts
- Příkaz: (bez popisu)
- Zápis souboru: src/lib/api-messages.ts
- Zápis souboru: src/lib/validation.ts
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Teď sloupec v databázi a migrace.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Úprava souboru: src/lib/conversations.ts
- Úprava souboru: src/lib/conversations.ts

</details>

**🤖 Claude Code:**

Teď odstraním `as const` z obsahu, aby anglická verze mohla mít stejný tvar, a přidám anglický obsah.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Zápis souboru: src/content/site-en.ts
- Zápis souboru: src/content/index.ts

</details>

**🤖 Claude Code:**

Teď rozdělím routy na českou skupinu `(cs)` a anglickou `en`, každou s vlastním kořenovým layoutem.

<details><summary>Kroky AI (7)</summary>

- Příkaz: (bez popisu)
- Zápis souboru: src/components/site/RootDocument.tsx
- Zápis souboru: src/app/(cs)/layout.tsx
- Zápis souboru: src/app/en/layout.tsx
- Zápis souboru: src/components/pages/HomePage.tsx
- Zápis souboru: src/app/(cs)/page.tsx
- Zápis souboru: src/app/en/page.tsx

</details>

**🤖 Claude Code:**

Teď sdílené stránky pro konverzaci a embed.

<details><summary>Kroky AI (21)</summary>

- Zápis souboru: src/components/pages/ConversationPage.tsx
- Zápis souboru: src/app/(cs)/k/[token]/page.tsx
- Zápis souboru: src/app/en/k/[token]/page.tsx
- Zápis souboru: src/components/pages/EmbedPage.tsx
- Zápis souboru: src/app/(cs)/embed/page.tsx
- Zápis souboru: src/app/en/embed/page.tsx
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Zápis souboru: src/components/site/Header.tsx
- Příkaz: (bez popisu)
- Zápis souboru: src/components/site/Hero.tsx
- Zápis souboru: src/components/site/WhatIsGeo.tsx
- Zápis souboru: src/components/site/Stats.tsx
- Zápis souboru: src/components/site/Audiences.tsx
- Zápis souboru: src/components/site/Services.tsx
- Zápis souboru: src/components/site/GeoCheckSection.tsx
- Zápis souboru: src/components/site/Process.tsx
- Zápis souboru: src/components/site/Pricing.tsx
- Zápis souboru: src/components/site/Faq.tsx
- Zápis souboru: src/components/site/Contact.tsx
- Zápis souboru: src/components/site/Footer.tsx

</details>

**🤖 Claude Code:**

Sekce webu jsou přeložené. Teď upravím odkazy na zdroje, chatové komponenty a kontrolu GEO.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Teď klient pro API: posílá jazyk stránky v hlavičce `Accept-Language` a u nové konverzace i v těle požadavku.

<details><summary>Kroky AI (2)</summary>

- Zápis souboru: src/lib/api-client.ts
- Příkaz: (bez popisu)

</details>

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Překládám klientské komponenty (simulátor odpovědi AI, kontrola webu, chat). Zbývá AnswerSimulator, pak API, agent a e-maily.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

### 🧑 Já · 22:37

> klidne rychleji subagenty sonnetu at to tak netrva

**🤖 Claude Code:**

Dobře, rozdělím zbytek mezi tři Sonnet subagenty. Každý dostane jiné soubory, takže si nebudou přepisovat práci. Klientské komponenty mezitím dodělám sám.

<details><summary>Kroky AI (6)</summary>

- Pomocný agent: API routes + geo check i18n
- Pomocný agent: Agent, email, owner messages i18n
- Pomocný agent: SEO, embed, docs i18n
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Klientské komponenty prošly typovou kontrolou. Mezitím zjistím, co vrátí neexistující URL, když aplikace nemá společný kořenový layout.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

SEO, embed a dokumentace jsou hotové (ze tří subagentů doběhl zatím ten jeden) a opravil jsem test administrace. Ještě čekám na subagenty pro API a agenta, pak spustím testy a build.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Konkrétní české chybové hlášky z kontroly webu vrátím zpátky. Obecnou anglickou použiju jen na anglické verzi.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Všichni tři subagenti skončili. Teď spustím typovou kontrolu, lint, testy a build najednou.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Typová kontrola, lint a všech 108 testů v 8 souborech prošly. Teď build.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Build prošel. Teď ověřím `/`, `/en` a neexistující adresu v prohlížeči.

<details><summary>Kroky AI (10)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: preview_start
- Prohlížeč: preview_start
- Prohlížeč: navigate
- Prohlížeč: javascript_tool
- Prohlížeč: javascript_tool
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Neexistující adresy vrací 404, `/` zůstává česky, sitemap obsahuje `/en`. Zbývá zkontrolovat hlavičku na mobilu.

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Na mobilu vypadá hlavička dobře. Uklidím po sobě a aktualizuju počet testů v dokumentaci.

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: resize_window
- Prohlížeč: preview_stop
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Anglická verze je hotová na webu i v chatu. Typová kontrola, lint, všech 108 testů i produkční build prochází. Nic není commitnuté ani nasazené.

**Co funguje:**
- **Web:** Česky zůstává na `/`, anglicky je na `/en`. V hlavičce je přepínač CZ/EN, `<html lang>` odpovídá jazyku a vyhledávače dostanou odkazy na obě verze (hreflang).
- **Formulář a chat:** Formulář, chat, simulátor odpovědi AI i kontrola webu jsou přeložené.
- **API:** Chybové hlášky přijdou v jazyce stránky. Na `/en` jsem to ověřil přímo v prohlížeči.
- **Asistent:** U konverzace se uloží jazyk. Asistent pak odpovídá anglicky a ceny uvádí jako „CZK 12,900“. Podklady o službách a cenách, ze kterých odpovídá, zůstaly české a asistent je při odpovědi překládá.
- **E-maily:** Návštěvníkovi chodí v jeho jazyce a odkaz vede na `/en/k/…`.
- **Tým:** WhatsApp a admin zůstávají česky. Anglické konverzace mají ve WhatsApp řádek „🇬🇧 Píše z anglické verze webu“ a v adminu štítek „EN“.
- **Vložený formulář:** Atribut `data-lang="en"` načte anglický formulář.
- **Ostatní:** Neexistující adresy vrací 404 a hlavička na mobilu se vejde. Do dokumentace přibyla sekce „Jazykové verze“ a aktualizoval jsem počet testů.

**Co jsem rozhodl za tebe:**
- U neúspěšné kontroly webu dostane česká verze dál konkrétní hlášku (třeba „Web přesměrovává příliš mnohokrát.“). Anglická verze dostane obecnou.
- `llms.txt` zůstal jen česky.

**Neověřeno:** Odeslání formuláře a odpověď asistenta jsem lokálně neprošel. Na portu 3000 běží dev server z jiného chatu, nejspíš se skutečnými klíči, takže by zpráva odešla do skupiny s hodnotiteli. Tenhle tok pokrývají jen automatické testy.

Při nasazení se v buildu na Vercelu spustí migrace `0003`, která přidá sloupec `locale`.

### 🧑 Já · 22:41

> Nasaď

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Nasazeno. Ověřím produkci.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Nasazeno. Anglická verze je na https://citovano.vercel.app/en a databázová migrace pro jazyk konverzace proběhla během buildu.

Na produkci jsem ověřil:
- `/en` má `lang="en"` a anglický titulek, `/` zůstává česky.
- Prázdný požadavek na API vrátí „Invalid request.“ pro angličtinu a „Neplatný požadavek.“ pro češtinu.
- Neexistující adresa vrací 404 a `/en/embed` se načte.
- Sitemap obsahuje `/en` a robots.txt blokuje `/en/k/` a `/en/embed`.

Skutečnou anglickou konverzaci jsem neposlal, protože by zpráva odešla do WhatsApp skupiny, kde jsou teď i hodnotitelé. Jestli chceš celý tok vyzkoušet, napiš si jednou z `/en` sám. Asistent by měl odpovědět anglicky a ve skupině se objeví řádek „🇬🇧 Píše z anglické verze webu“.

Nic není commitnuté. Projekt na Railway jsem nesmazal.

### 🧑 Já · 22:42

> tyto dve slozky tam nebudou bude tam jen jedna nejak to udelej ale jednoduse
>
> _(přiložen obrázek: 1×)_

<details><summary>Kroky AI (8)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Stránky jsou přesunuté do jedné složky `app/[locale]` a `proxy.ts` mapuje české adresy na `/cs`. Teď upravím komentáře a testy a pak spustím kontrolu.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Build prošel. Produkční build ověřím přes `next start` na vlastním portu, abych nesahal do cizího dev serveru.

<details><summary>Kroky AI (10)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: preview_start
- Prohlížeč: javascript_tool
- Prohlížeč: preview_stop
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Upravil jsem layout administrace a typová kontrola teď hlásí chyby. Podívám se na ně.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Chyby jsou jen ve vygenerovaných typech v `.next/dev`. Ty pořád přepisuje dev server z jiného chatu, který běží nad starou strukturou složek. Smažu je a pustím build hned znovu.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Místo dvou složek je teď jedna `src/app/[locale]/` a v ní všechny stránky pro oba jazyky. Tak to doporučuje i dokumentace Next.js. Adresy webu se nemění: česky dál `/`, `/k/…` a `/admin`, anglicky `/en/…`.

```
src/app/[locale]/
  layout.tsx            ← jeden layout pro oba jazyky
  page.tsx, opengraph-image.tsx
  admin/, embed/, k/[token]/
```

Jak to funguje:
- **Proxy:** `src/proxy.ts` české adresy bez předpony neviditelně přepíše na `/cs/…`. `/en/…` nechá být. Heslo pro admin hlídá i u `/cs/admin` a `/en/admin`.
- **Jazyk stránky:** stránka ho zjistí přes nový `src/lib/page-locale.ts` (`pageLocale()`). Prosté čtení `params` neprošlo buildem u `/k/[token]`, protože token není při buildu známý.
- **Admin:** zůstává jen česky, `/en/admin` vrátí 404.

Lint, 110 testů a produkční build prochází. Na produkčním buildu (`next start`) jsem ověřil:
- `/` a `/en` mají správný `lang` a titulek;
- konverzace, embed a 404 fungují;
- admin vrací 401;
- OG obrázek, `favicon.ico` a `llms.txt` se načtou.

Dokumentaci jsem upravil na novou strukturu.

Dev server z jiného chatu na portu 3000 běží pořád nad starou strukturou a zapisuje zastaralé typy do `.next/dev/types`. Kvůli tomu lokální `npm run typecheck` a build hlásí chyby, dokud ten server nerestartuješ. Na Vercelu to nevadí.

Nic není commitnuté a na produkci zatím běží předchozí verze se dvěma složkami.

### 🧑 Já · 22:47

> at toto neni v komponentech at vsechny preklady jsou nekde v jednom souboru
>
> _(přiložen obrázek: 1×)_

<details><summary>Kroky AI (8)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Překlady z 27 slovníků jsou teď v jednom souboru `src/content/translations.ts` a typová kontrola prochází. Dodělávám vykreslení textů s odkazy na zdroje, popisky formuláře a e-maily.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Typy, lint a testy prochází. Zkontroluju, jestli někde mimo překladový soubor nezůstaly české nebo anglické texty.

<details><summary>Kroky AI (4)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Build prošel. Ještě v produkčním buildu zkontroluju, že se texty s tučným písmem a odkazy na zdroje vykreslují jako dřív.

<details><summary>Kroky AI (9)</summary>

- Prohlížeč: preview_start
- Prohlížeč: javascript_tool
- Prohlížeč: javascript_tool
- Prohlížeč: navigate
- Prohlížeč: javascript_tool
- Prohlížeč: javascript_tool
- Prohlížeč: find
- Prohlížeč: computer
- Prohlížeč: javascript_tool

</details>

**🤖 Claude Code:**

Na `/en` se formulář, simulátor i texty s odkazy na zdroje vykreslují správně. Zastavím server a doplním dokumentaci.

<details><summary>Kroky AI (3)</summary>

- Prohlížeč: preview_stop
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Všechny překlady jsou teď v jednom souboru `src/content/translations.ts`. V komponentách nezůstal žádný slovník.

**Jak soubor vypadá:**
- Je v něm celý blok `cs` a celý blok `en` se stejnými klíči, rozdělené podle sekcí (`header`, `hero`, `contactForm`, `chatThread`, `api`, `email`, `geoCheckItems`…).
- Angličtina má typ `Translations = typeof cs`, takže TypeScript nahlásí chybu, když v ní nějaký text chybí nebo přebývá.
- Komponenty si texty berou takhle: `const t = getTranslations(locale).header;`

**Co jsem do souboru přesunul:**
- texty všech komponent webu a chatu, včetně ukázkových dotazů v simulátoru odpovědi AI;
- chybové hlášky API (soubor `api-messages.ts` jsem smazal);
- chyby na straně klienta;
- popisky položek kontroly webu;
- e-maily návštěvníkovi;
- odpověď asistenta pro případ, že selže;
- popisky výběru služby a rozpočtu;
- strukturovaná data pro vyhledávače;
- popisek „Zdroj“ u odkazů na zdroje.

**Co se změnilo v textech:** Tři texty s tučným písmem a odkazem na zdroj byly dřív JSX. Teď jsou to obyčejné řetězce se značkami, třeba `"**GEO (…)** je…"` a `"…IIT Dillí[4]."`. Vykreslí je nová malá komponenta `<RichText>` v `ui.tsx`. V produkčním buildu jsem ověřil, že HTML vychází stejně jako dřív, česky i anglicky.

**Co zůstalo mimo:**
- Obsah webu (služby, ceny, FAQ) je dál v `site.ts` a `site-en.ts`, protože z `site.ts` čerpá i asistent.
- Pravidlo „piš anglicky“ v `prompt.ts` je pokyn pro model, ne překlad.
- Řádek „🇬🇧 Píše z anglické verze webu“ jde jen týmu a je jen česky.

Build, lint i 110 testů prochází, dokumentaci jsem upravil. Nic není commitnuté a na produkci zatím běží verze se dvěma složkami a překlady v komponentách.

### 🧑 Já · 22:51

> Nasaď

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Nasazeno na https://citovano.vercel.app. Běží tam verze s jednou složkou `app/[locale]` a se všemi překlady v `src/content/translations.ts`.

Na produkci jsem ověřil:
- `/` je česky (`lang="cs"`), `/en` anglicky (`lang="en"`).
- Konverzace (`/k/…`) i vložený formulář (`/embed`) fungují v obou jazycích.
- Neexistující adresa vrátí 404.
- `/admin` i `/en/admin` chtějí heslo (401).
- Tučné písmo a odkazy na zdroje se vykreslují správně, třeba „IIT Delhi[4]“.
- API vrací chyby v jazyce stránky.
- Anglický náhledový obrázek pro sdílení (`/en/opengraph-image/en`) se načte.
- `favicon.ico`, `llms.txt`, sitemap a hlavička pro vkládání na cizí weby jsou v pořádku.

Nic není commitnuté. Dev server z jiného chatu na portu 3000 teď na `/en` vrací 404, protože běží nad starou strukturou složek, takže ho bude potřeba restartovat.

### 🧑 Já · 22:53

> ty blbe vsak to nefunguje rozjed subagenty na toto at to fixnou pak na kurewsky velke otestovani vseho do posledniho detailu pak se podivej na repo a pak se podivej na github na repa co delaji to same co my tady a podivej co jde vylepsit atd
>
> _(přiložen obrázek: 1×)_

**🤖 Claude Code:**

Ten 404 dělá starý dev server na portu 3000. Spustil se ještě se starou strukturou složek a nové `app/[locale]` nevidí. Produkce `/en` vrací 200. Server restartuju a ověřím to.

<details><summary>Kroky AI (9)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: preview_start
- Prohlížeč: preview_start
- Prohlížeč: navigate
- Prohlížeč: computer
- Pomocný agent: Exhaustive testing of everything
- Pomocný agent: Code review of the repo
- Pomocný agent: Research similar GitHub projects

</details>

**🤖 Claude Code:**

Lokální `/en` na portu 3000 už funguje. Starý dev server běžel ještě se strukturou složek z doby před přesunem do `app/[locale]`, proto vracel 404. Produkce byla v pořádku. Server jsem restartoval v režimu s napodobeninami služeb, takže zkoušky nic nepošlou skutečným lidem.

Na pozadí běží tři subagenti:
1. **Testování:** projde všechny adresy, chat, kontrolu webu, admin, vkládaný formulář, mobil i přístupnost. Na lokálu zkouší všechno, na produkci jen čte nebo posílá požadavky, které neprojdou kontrolou vstupu. Nic se tak nedostane do skupiny s hodnotiteli.
2. **Review kódu:** chyby, bezpečnost, práce s modelem, SEO, zbytky po předělávce na dva jazyky a dokumentace.
3. **Průzkum GitHubu:** podobné projekty (nástroje pro kontrolu webu z pohledu AI, asistenti pro poptávky s předáním na tým) a konkrétní nápady, co z nich převzít.

Až doběhnou, opravím nalezené chyby a pošlu ti shrnutí s návrhy vylepšení.

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

**🤖 Claude Code:**

Průzkum GitHubu je hotový. Testování a review kódu ještě běží. Až doběhnou, opravím nalezené chyby a pošlu ti jedno shrnutí. Návrhy z GitHubu do něj zařadím.

<details><summary>Kroky AI (18)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Úprava souboru: tests/geo-check.test.ts
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Teď přidám vlastní stránku 404 v obou jazycích a sdílenou cestu ke konverzaci.

<details><summary>Kroky AI (7)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Zápis souboru: src/app/[locale]/not-found.tsx
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Stránka 404 teď funguje česky i anglicky a je v designu webu. Ještě doladím její titulek a pak opravím zbývající drobnosti.

<details><summary>Kroky AI (13)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Odkaz pro tým vede schválně na českou verzi, protože tým pracuje česky a test to hlídá. Tuhle změnu proto vracím a nechávám jen sdílenou funkci pro cestu ke konverzaci.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Paralelní test bez opravy padá (8 poptávek ze stejné IP místo 5) a s opravou projde. Teď dokumentace.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Lint, typecheck, 114 testů i build prochází. Ještě ověřím v produkčním sestavení stránku 404, metadata soukromých stránek a formulář v prohlížeči.

<details><summary>Kroky AI (7)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: preview_start
- Příkaz: (bez popisu)
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Ověřeno: server odmítl e-mail `a@b`, chyba se zobrazila anglicky a jméno, e-mail i zpráva ve formuláři zůstaly.

<details><summary>Kroky AI (1)</summary>

- Prohlížeč: preview_stop

</details>

**🤖 Claude Code:**

Lokální `/en` už funguje: starý dev server běžel ještě se strukturou složek z doby před přesunem do `app/[locale]`, proto vracel 404. Testování, review i průzkum GitHubu jsou hotové a 14 chyb z nich jsem opravil. Lint, typecheck, 114 testů (4 nové) i build prochází. Nic není commitnuté ani nasazené.

## Co se změnilo

**Závažné:**
- **Kontrola webu šla zaseknout.** Stránka plná neuzavřených tagů by zablokovala server na několik minut. Teď se rozebírá nejvýš 100 000 znaků HTML a nejhorší případ trvá do půl sekundy. Hlídá to nový test.
- **Souběžné poptávky obešly limity.** Osm poptávek ze stejné IP odeslaných naráz projde všech osm místo pěti a každá by zavolala model a poslala zprávu do WhatsAppu. Teď se konverzace zakládají po jedné. Nový test bez opravy padá, s opravou projde.
- **Zaseknutý Claude.** Volání nemělo časový limit, takže požadavek visel, dokud Vercel funkci neukončil, a tým se o návštěvníkovi nedozvěděl. Teď má volání limit 12 s; když model neodpoví, konverzace se předá týmu. Useknutá nebo odmítnutá odpověď modelu se návštěvníkovi neukáže a jde stejnou cestou.
- **Formulář se po chybě vymazal.** Když server vstup odmítl, návštěvník musel psát všechno znovu. Ověřil jsem v prohlížeči, že údaje teď zůstanou. Stejně se zprávou v chatu: při neúspěšném odeslání se text vrátí do pole.

**Drobnější:**
- Znak NUL ve vstupu vracel chybu 500, teď 400 nebo 404.
- Jméno s odřádkováním mohlo podvrhnout řádek ve zprávě pro tým nebo v pokynech agenta. Jméno, e-mail a web teď musí být na jednom řádku.
- Neplatný odkaz `/k/...` smazal konverzaci uloženou v prohlížeči. Už ji nemaže.
- Místo holé anglické stránky Next.js je teď vlastní stránka 404 v designu webu a v jazyce stránky.
- Skryté pole proti robotům se jmenovalo „company“, které prohlížeč umí vyplnit sám, takže by skutečný člověk mohl dostat chybu. Přejmenoval jsem ho na „fax“.
- Tajný token konverzace se už neposílá do Vercel Analytics.
- Kopírování odkazu nespadne, když je schránka blokovaná.
- Stránky `/k` a `/embed` už nemají canonical a hreflang domovské stránky.
- Proxy zachovává query string.
- Ze strukturovaných dat jsem odebral neplatné `inLanguage` u Organization.
- Opravil jsem zastaralou sekci „Struktura“ v README a nepravdivé tvrzení o limitech v DOKUMENTACE.md.
- Do `.gitignore` jsem přidal `.idea/`, `.solofounder/` a `.claude/settings.local.json`.

Odkaz pro tým ve WhatsAppu a v adminu vede schválně na českou verzi konverzace, protože tým pracuje česky. Tester to hlásil jako nesoulad, ale je to záměr, který hlídá test, tak jsem to nechal.

## Co jsem neopravoval
- Na mobilu chybí menu: odkazy na sekce pod 768 px zmizí.
- Kotvy na anglické stránce jsou české (`#kontakt`, `#cenik`).
- Přepínač jazyka na stránce `/k` vede na úvod, ne na stejnou konverzaci.
- Formulář se při načtení na chvíli zobrazí jako „Načítám…“, takže ho roboti a prohlížeče bez JavaScriptu nevidí.
- Stránka 404 se v produkčním sestavení vykresluje až v prohlížeči. Kód 404 i jazyk jsou správně, ale titulek záložky je výchozí titulek webu.
- `llms.txt` je jen česky.

## Nápady z podobných projektů na GitHubu
1. **Kontrola, co AI bot opravdu dostane.** Dnes čteme jen `robots.txt`, jenže mnoho webů blokuje AI boty až na CDN nebo firewallu, což v robots.txt vidět není. Tak to dělá OpenGSO.
2. **Více kontrol webu.** Jeden nadpis H1, canonical, `lang`, datum poslední úpravy a příznaky `nosnippet`. Seznam AI botů doplnit z ai.robots.txt (ChatGPT-User, Claude-User, Applebot-Extended). Každá kontrola je malá změna.
3. **Celkové skóre se zveřejněnými vahami**, jasně označené jako „technická připravenost“, ne viditelnost v AI. Inspirace: Canonry.
4. **Kvalifikace poptávky jako nástroj agenta** (cíl, termín, rozpočet, kdo rozhoduje). Výsledek by šel do zprávy pro tým i do adminu a dal by se z něj měřit úspěch.
5. **Stav „převzal člověk“**, ve kterém agent mlčí, dokud ho tým nepustí zpátky.

Většina čísel, kterými se tyhle nástroje chlubí (například „+115 % viditelnosti“ nebo „FAQ = 2,7× víc citací“), nemá v repozitářích doložený zdroj. Podle studie Ahrefs (asi 137 000 webů) zhruba 97 % souborů `llms.txt` nedostalo za měsíc ani jeden požadavek. Naše formulace „orientační technická kontrola“ je proto správná.

Railway projekt je pořád nesmazaný a `docs/szn_rag_2027-zadani.pdf` do tohoto úkolu nepatří.

### 🧑 Já · 23:07

> tak to kurwa oprav 
>
>
> o jsem neopravoval
>
> * Na mobilu chybí menu: odkazy na sekce pod 768 px zmizí.
> * Kotvy na anglické stránce jsou české (`#kontakt`, `#cenik`).
> * Přepínač jazyka na stránce `/k` vede na úvod, ne na stejnou konverzaci.
> * Formulář se při načtení na chvíli zobrazí jako „Načítám…“, takže ho roboti a prohlížeče bez JavaScriptu nevidí.
> * Stránka 404 se v produkčním sestavení vykresluje až v prohlížeči. Kód 404 i jazyk jsou správně, ale titulek záložky je výchozí titulek webu.
> * `llms.txt` je jen česky.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Pracuju na všech šesti bodech. Začínám anglickými kotvami: na `/en` budou `#pricing`, `#contact` a podobně. Pak přidám menu pro mobil.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Kotvy hotové. Teď menu pro mobil: rozbalovací tlačítko pod 768 px, které se po kliknutí na odkaz samo zavře.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Menu a přepínač jazyka jsou hotové: na `/k/...` teď přepínač vede na stejnou konverzaci v druhém jazyce. Teď formulář, aby byl v HTML hned bez JavaScriptu.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Formulář je teď v HTML hned. Zbývá stránka 404, která se vykresluje až v prohlížeči. Hledám, proč to tak je.

<details><summary>Kroky AI (11)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Prohlížeč: preview_list
- Prohlížeč: preview_stop
- Příkaz: (bez popisu)
- Prohlížeč: preview_start
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Stránka 404 se teď vykreslí na serveru: kód 404, titulek „Stránka nenalezena · Page not found“, čeština i angličtina. Zbývá anglický `llms.txt`.

<details><summary>Kroky AI (3)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Obsah webu je v obou jazycích ve stejné struktuře, takže `llms.txt` přepíšu na jednu funkci pro oba jazyky.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

`llms.txt` je teď v obou jazycích a oba soubory na sebe odkazují. Přidám test pro přepínač jazyka a spustím celou kontrolu.

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Kontroly prošly (117 testů). Teď v prohlížeči ověřím mobilní menu na šířce 375 px a přepínač jazyka na stránce konverzace.

<details><summary>Kroky AI (2)</summary>

- Prohlížeč: resize_window
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Na 375 px se tlačítko „Contact us“ zalomí na dva řádky. Na úzkém displeji ho proto schovám do menu, protože hned pod hlavičkou je stejné tlačítko v úvodu.

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch
- Prohlížeč: browser_batch

</details>

**🤖 Claude Code:**

Přepínač na `/k/abc123` vede na `/en/k/abc123`. Teď aktualizuju dokumentaci a spustím build.

<details><summary>Kroky AI (4)</summary>

- Prohlížeč: resize_window
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Všechny tyto soubory jsem v tomhle kole upravoval, takže je naformátuju a spustím celou kontrolu včetně buildu.

<details><summary>Kroky AI (5)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: preview_start
- Příkaz: (bez popisu)
- Prohlížeč: browser_batch
- Prohlížeč: preview_stop

</details>

**🤖 Claude Code:**

Opravil jsem všech šest bodů. Lint, typecheck, 117 testů (3 nové) i build prochází a každou opravu jsem ověřil v prohlížeči. Nic není commitnuté ani nasazené.

- **Menu na mobilu:** pod 768 px je v hlavičce tlačítko ☰ s odkazy na všechny sekce a s „Napsat nám“. Po kliknutí na odkaz se samo zavře a stránka skočí na sekci, ověřeno na šířce 375 px. Tlačítko „Napsat nám“ bylo na úzkém mobilu ve dvou řádcích, proto je pod 640 px jen v menu. Hned pod hlavičkou je stejné tlačítko v úvodu stránky.
- **Anglické kotvy:** anglická stránka má `#pricing`, `#contact`, `#what-is-geo` a podobně, česká zůstává u `#cenik`, `#kontakt`. Všechny kotvy jsou v `translations.ts` pod klíčem `sections`.
- **Přepínač jazyka:** otevře stejnou stránku v druhém jazyce, `/k/abc123` vede na `/en/k/abc123` a zpět. Bez JavaScriptu vede na úvod druhé verze. Kotvu (`#...`) nepřenáší, protože se v jazycích liší.
- **Formulář:** je v HTML hned, takže ho vidí roboti i prohlížeče bez JavaScriptu. Když má návštěvník uloženou konverzaci, formulář se po načtení vymění za chat. Jen na odkazu `/k/...` se ještě zobrazí „Načítám…“, dokud se konverzace nenačte.
- **Stránka 404:** podle dokumentace Next.js pro náš případ (kořenový layout v `[locale]`) je teď v `global-not-found.tsx` a vykresluje se celá na serveru. Vrací kód 404, má vlastní titulek a je mimo indexování. Protože globální 404 nezná jazyk adresy, je česky i anglicky. Musel jsem kvůli ní zapnout příznak `experimental.globalNotFound` v `next.config.ts`; Next.js ho vede jako experimentální.
- **`llms.txt`:** česky na `/llms.txt`, anglicky na `/en/llms.txt` a oba soubory na sebe odkazují. Oba se generují jednou funkcí v `src/lib/llms-txt.ts` ze stejného obsahu jako web.

Jedna drobnost zůstává: když tým v adminu otevře neexistující konverzaci, stránka vrací kód 200 a „nenalezeno“ ukáže až prohlížeč. Je to jen za heslem, takže jsem to neřešil.

Dokumentaci (`DOKUMENTACE.md`, README) jsem aktualizoval.

### 🧑 Já · 23:16

> no ok a co z tech ostatnich rep ??

<details><summary>Kroky AI (11)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Strukturovaná data a sitemap mají teď datum poslední úpravy a stránka má uzly WebSite a WebPage. Teď hodnoticí sada agenta: přidám kontrolu, že agent nevymýšlí ceny.

<details><summary>Kroky AI (1)</summary>

- Příkaz: (bez popisu)

</details>

> _(Konverzace byla dlouhá, aplikace ji tady automaticky shrnula a pokračovala.)_

<details><summary>Kroky AI (9)</summary>

- Čtení souboru: src/lib/agent/evals.ts
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Úprava souboru: src/lib/agent/evals.ts
- Úprava souboru: src/lib/agent/evals.ts
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Teď test pro anglické zápisy.

<details><summary>Kroky AI (5)</summary>

- Úprava souboru: tests/evals.test.ts
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Lint, typy a 120 testů prošly. Teď build a kontrola geo checku v prohlížeči na mock serveru.

<details><summary>Kroky AI (7)</summary>

- Příkaz: (bez popisu)
- Prohlížeč: preview_list
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Všechno prošlo (lint, typy, 120 testů, build). Geo kontrola na produkčním webu ukazuje nový bod „Struktura stránky“. Teď dopisuju dokumentaci.

<details><summary>Kroky AI (6)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Dopisuju do dokumentace krátkou zmínku o strukturovaných datech a datu poslední úpravy.

<details><summary>Kroky AI (3)</summary>

- Úprava souboru: docs/DOKUMENTACE.md
- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Z podobných repozitářů jsem převzal pět věcí. Lint, kontrola typů, 120 testů i build prochází. Geo kontrolu jsem pustil i proti `citovano.vercel.app` a ukazuje všechny body správně. Nic není commitnuté ani nasazené.

**Co jsem přidal:**
- **Roboti, které AI pošle na web, když se uživatel na firmu zeptá.** Kontrola teď hlídá i `ChatGPT-User`, `Claude-User`, `Perplexity-User` a `Applebot-Extended`. Když web tyto roboty blokuje, kontrola to označí jako varování. Náš `robots.txt` je teď výslovně povoluje.
- **Zákaz úryvků.** `nosnippet` nebo `max-snippet:0` kontrola označí jako varování: stránku pak AI sice najde, ale nemůže z ní citovat.
- **Nový bod „Struktura stránky“.** Kontroluje, že stránka má jeden nadpis H1, uvedený jazyk a kanonickou adresu.
- **Strukturovaná data a mapa webu.** Strukturovaná data mají nové uzly `WebSite` a `WebPage` s datem poslední úpravy. Mapa webu má `lastmod`. Datum se bere z jednoho místa, z `updatedAt` v `site.ts`.
- **Hlídání vymyšlených cen v anglických odpovědích.** Kontrola v hodnoticí sadě poznala jen české zápisy jako „12 900 Kč“. Teď pozná i „CZK 12,900“, eura a dolary. V sadě přibyla anglická situace s dotazem na cenu, se skutečným modelem zatím neběžela.

**Co jsem vynechal a proč:**
- **Stahování webu se jménem AI robota:** výsledek by nebyl spolehlivý. Firewally ověřují roboty podle IP adresy, takže by kontrola hlásila blokace, které skutečné roboty nepotkají.
- **Celkové skóre webu:** bylo by to naše vlastní číslo, které nic neměří.
- **Markdown kopie stránky:** důkazy, že pomáhá citacím, jsou slabé.
- **Profily v `sameAs`:** firma žádné skutečné profily nemá a vymýšlet je nebudu.
- **Kvalifikace poptávky a převzetí chatu člověkem:** obojí mění chování agenta. Ověřit to jde jen placeným `npm run eval` na tvůj klíč, takže to bez tvého souhlasu nedělám.

Dokumentaci jsem aktualizoval: popis kontroly a strukturovaných dat, 11 situací v hodnoticí sadě, 120 testů. U starého běhu evalu (20 z 20) jsem dopsal, že tehdy ještě nebyla anglická situace.

### 🧑 Já · 23:23

> Nasaď

<details><summary>Kroky AI (2)</summary>

- Příkaz: (bez popisu)
- Příkaz: (bez popisu)

</details>

**🤖 Claude Code:**

Nasazeno na https://citovano.vercel.app, deploy je ve stavu Ready.

Na produkci jsem kontroloval jen načítání stránek, nic se nezapisovalo:
- **Stránky:** `/`, `/en`, `/llms.txt`, `/en/llms.txt`, `/sitemap.xml` a `/robots.txt` vrací 200, neexistující adresa vrací 404.
- **Mapa webu:** má u obou jazyků datum poslední úpravy `2026-12-06`.
- **`robots.txt`:** povoluje i nové roboty `Claude-User` a `Perplexity-User`.
- **Strukturovaná data:** anglická stránka v nich má nový uzel `WebPage` s jazykem `en`.

Novou geo kontrolu ani konverzaci jsem na produkci nespouštěl, protože by zapsaly do produkční databáze. Nic není commitnuté.

