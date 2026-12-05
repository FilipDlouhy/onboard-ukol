# Rešerše: technické volby

Stav k prosinci 2026.

## 1. Kanál pro majitele

Zadání: skupina na WhatsAppu, Telegramu nebo Signalu, do které agent píše a ze které
čte odpovědi.

| Možnost | Skupiny | Cena | Háček |
|---|---|---|---|
| Telegram Bot API | ano, oficiálně | zdarma | hodnotitelé musí mít Telegram |
| WhatsApp Business (Cloud API) | jen ověřené firemní účty | za zprávy | pro jednotlivce nedosažitelné |
| **WhatsApp přes Green API** | ano | zdarma (3 chaty/měsíc) | neoficiální, proti podmínkám WhatsAppu |
| Vlastní brána (WAHA, Evolution API, Baileys) | ano | zdarma | potřebuje trvale běžící server, na Vercelu nejde |
| Signal (signal-cli) | ano | zdarma | vlastní server, složitá registrace |

**Volba:** WhatsApp přes Green API. Rozhodlo, že hodnotitelé WhatsApp používají a že brána
nevyžaduje vlastní server. Riziko (neoficiální cesta) je popsané v dokumentaci a kód kanálu
je oddělený, aby šel vyměnit.

Ověřeno v dokumentaci Green API:

- odeslání: `POST {apiUrl}/waInstance{id}/sendMessage/{token}`, vrací `idMessage`,
- příjem: webhook s hlavičkou `Authorization: Bearer <token>`, opakuje se do úspěchu,
- odpověď na zprávu nese ID původní zprávy (`stanzaId`),
- zprávy psané z telefonu účtu chodí jako `outgoingMessageReceived` ve stejném tvaru,
- interaktivní tlačítka ve skupinách nejsou, proto majitel odpovídá textem.

## 2. Jak „čekat na člověka“ na serverless

Na Vercelu neběží proces, který by mohl čekat hodinu na odpověď. Zvažované přístupy:

| Přístup | Hodnocení |
|---|---|
| Durable workflow (Vercel Workflow, Inngest, Temporal) | robustní, ale další služba a další pojmy |
| Frameworky s vestavěným přerušením (OpenAI Agents SDK, AI SDK) | stav běhu se stejně musí někam uložit |
| **Stav v databázi** | nejjednodušší: sloupec `status` a tabulka zpráv |

**Volba:** stav v databázi. Pauza je řádek `status = 'waiting_owner'`, pokračování spustí webhook.
Agent je pak obyčejná funkce „přečti historii, zavolej model, ulož odpověď“.

## 3. LLM

Claude Messages API přes oficiální SDK (`@anthropic-ai/sdk`), bez agentního frameworku. Agent má
jeden nástroj a nejvýš dvě volání modelu na kolo, framework by přidal víc kódu, než ušetřil.
Model se nastavuje proměnnou `ANTHROPIC_MODEL`, výchozí je Claude Haiku 5.5 (nejlevnější).
Původně byl agent na OpenAI Responses API, na Claude jsem ho přepnul kvůli ceně.

## 4. Persistence

Postgres na Neonu (bezplatný tarif, uspává se), Drizzle ORM s ovladačem `pg`.
Lokálně a v testech Postgres v Dockeru, stejné migrace.
Zvažováno: Vercel KV/Redis (hůř se dotazuje na historii), SQLite (na Vercelu nemá trvalý disk),
Supabase (víc, než je potřeba).

## 5. Veřejné repozitáře, ze kterých jsem čerpal vzory

| Repozitář | Co jsem si vzal |
|---|---|
| openai/openai-agents-js | vzor human-in-the-loop: nástroj, přerušení, pokračování |
| vercel/ai (cookbook) | potvrzování nástrojů člověkem |
| vercel/workflow | myšlenka „háčku“, který probudí čekající běh |
| openai/openai-cs-agents-demo | pravidla a zábrany zákaznického agenta |
| vercel/chatbot | schéma Chat/Message v Drizzle |
| shadcn-ui/ui, magicuidesign/magicui, ibelick/motion-primitives, tailark/blocks | struktura sekcí landing page a jednoduché animace |

Kód z nich není zkopírovaný. Řešení je záměrně menší než kterýkoli z nich.

## 6. Rychlá GEO kontrola webu: co dělají veřejné nástroje

Podklad k rozšíření: pět veřejných nástrojů, které weby kontrolují z pohledu AI, a dva pomocné
repozitáře (čtení `robots.txt`, seznam robotů):

| Repozitář | Co jsem si vzal |
|---|---|
| sherwinvishesh/OpenGSO | hodnotit jen pár jasných bodů, zbytek uvádět jako doporučení |
| agencyenterprise/aiseo-audit | `llms.txt` jen jako informace bez bodů; dobře popsané kontroly |
| lireking/seo-geo-audit | kontrola bez závislostí: text a strukturovaná data v HTML ze serveru |
| Auriti-Labs/geo-optimizer-skill | přehled, které oblasti se obvykle hodnotí |
| zubair-trabzada/geo-seo-claude | šíře témat (ale hodnotí je LLM, ne pevná pravidla) |
| samclarke/robots-parser | postup čtení `robots.txt` podle RFC 9309 |
| ai-robots-txt/ai.robots.txt | seznam AI robotů (přes 200 názvů) |

**Na čem se nástroje shodnou:** přístup AI robotů v `robots.txt`, obsah přímo v HTML ze serveru,
strukturovaná data, titulek a popis, zákaz indexace, mapa webu, `llms.txt`. To je přesně sedm
bodů mé kontroly.

**Co jsem vynechal:** strukturu nadpisů, hodnocení „citovatelnosti“ a důvěryhodnosti textu,
zmínky o značce, rychlost (chce to prohlížeč) a seznamy desítek robotů. Je to buď subjektivní, nebo na rychlou
kontrolu moc složité.

**Seznam robotů** je ověřený v dokumentaci provozovatelů (OpenAI, Anthropic, Perplexity,
Google, Seznam) a rozdělil na dva druhy. Roboti, kteří hledají zdroje pro odpovědi
(OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot, SeznamBot): jejich zákaz
je problém. Roboti pro trénování modelů (GPTBot, ClaudeBot, Google-Extended): zákaz je
legitimní volba a citacím nebrání. AI přehledy Googlu se neřídí tokenem Google-Extended, ale
běžným Googlebotem. U Bingu a Copilotu se oficiální stránku otevřít nepodařilo, údaj je
z druhotných zdrojů.

**Jak poctivě to celé je:**

- JavaScript: provozovatelé to sami neuvádějí. Vycházím z měření Vercelu a MERJ (prosinec 2024),
  podle kterého roboti OpenAI, Anthropicu a Perplexity JavaScript nespouštějí, Googlebot ano.
- `llms.txt`: Google píše, že ho vyhledávání ignoruje. Studie Ahrefs (červen 2026) ukázala, že
  97 % těchto souborů si za měsíc nikdo nevyžádal. Proto ho kontrola nehodnotí.
- Strukturovaná data: Google píše, že pro AI vyhledávání nejsou nutná, Microsoft, že pomáhají
  obsahu porozumět. Řízenou studii vlivu na citace jsem nenašel, a kontrola to tak i říká.

**Ochrana proti SSRF** vychází z doporučení OWASP (ověřit adresu, na kterou se skutečně
připojuji, vypnout automatická přesměrování, každý skok ověřit znovu) a z toho, jak to dělají
knihovny `request-filtering-agent` a `ssrf-req-filter`. Omezení na IPv4 je zjednodušení
z dokumentace undici: odpadne celý seznam zvláštních rozsahů IPv6.

## 7. Verze

Next.js 16.5, React 19.3, Tailwind CSS 4.3, @anthropic-ai/sdk 1.17, drizzle-orm 0.45, zod 4.6,
resend 6.42, undici 8.14, vitest 5.1. Next.js 16 má oproti starším verzím změny (asynchronní `params`,
`cacheComponents`), kód se řídí dokumentací přibalenou v `node_modules/next/dist/docs/`.
