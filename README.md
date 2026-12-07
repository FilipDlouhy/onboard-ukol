# Citováno

Vstupní úkol na pozici Junior Web & AI Developer (ON BOARD & Montei).

Landing page smyšlené agentury Citováno, která prodává GEO (optimalizaci webu pro odpovědi AI).
Kontaktní formulář se po odeslání změní v chat. Odpovídá v něm AI agent, který zná nabídku
z webu. O každé poptávce napíše majitelům do WhatsApp skupiny, a když si neví rady, zeptá se
jich tam. Jejich odpověď pak předá zákazníkovi vlastními slovy.

Navíc je na stránce rychlá kontrola webu: zadáte adresu a uvidíte, jestli se na web dostanou
AI roboti a jestli je obsah čitelný i pro ně.

Běží na <https://citovano.vercel.app>.

## Kde co najdete

- [docs/DOKUMENTACE.md](docs/DOKUMENTACE.md): koncept, architektura, práce s AI, čas, co je ověřené
- [docs/CAST-B.md](docs/CAST-B.md): část B, zkušenosti s tvorbou webů
- [docs/ai-konverzace/](docs/ai-konverzace/README.md): záznamy konverzací s AI
- [docs/PRUVODCE-KODEM.md](docs/PRUVODCE-KODEM.md): v jakém pořadí číst kód
- [docs/NASAZENI.md](docs/NASAZENI.md): účty, klíče a nasazení krok za krokem

Většinu kódu psal Claude Code podle mého zadání. Co jsem rozhodl a udělal sám, je v dokumentaci.

## Spuštění

Potřebujete Node.js 22+ a Docker. Účty ani klíče nejsou nutné, vnější služby jsou napodobené.

```bash
npm install
```

```bash
docker compose up -d
```

```bash
npm run db:migrate
```

Pak ve dvou terminálech:

```bash
npm run mocks
```

```bash
npm run dev:mock
```

Web je na <http://localhost:3000>. Na <http://localhost:4010> je napodobená WhatsApp skupina,
kde vidíte zprávy od bota a můžete odpovědět za majitele. Napodobený model se majitele zeptá,
když zpráva obsahuje třeba slovo „sleva“ nebo „termín“.

Se skutečnými službami: zkopírujte `.env.example` do `.env.local`, doplňte klíče podle
[docs/NASAZENI.md](docs/NASAZENI.md) a spusťte `npm run dev`.

## Testy

```bash
npm test
```

Testy potřebují běžící databázi (`docker compose up -d`). `npm run eval` pustí agenta se
skutečným modelem na 11 modelových situací, na to už klíč potřeba je.

## Použité technologie

Next.js, TypeScript, Tailwind, Postgres (Drizzle), Claude API, Green API pro WhatsApp, Vercel.
