# Návod na nasazení

Postup od prázdných účtů po běžící web s agentem napojeným na WhatsApp skupinu.
Počítejte zhruba s hodinou. Všechny služby mají pro tento rozsah bezplatný tarif,
jen Claude API od Anthropicu vyžaduje předplacený kredit (5 USD na demo bohatě stačí).

Hodnoty, které cestou získáte, si zapisujte do `.env.local` (vzor je v `.env.example`).
Stejné proměnné pak nastavíte na Vercelu.

## 1. Databáze – Neon přes Vercel

Databázi založí Vercel sám a `DATABASE_URL` rovnou zapíše do projektu, nic se nekopíruje.
V propojeném projektu (`npx vercel link`, viz sekce 6):

```bash
npx vercel integration accept-terms neon --yes
npx vercel integration add neon --billing-plan free_v3 --meta region=fra1 --meta auth=false --no-env-pull
```

První příkaz odsouhlasí podmínky Neonu (jednou za tým). `--no-env-pull` nechá lokální
`.env.local` beze změny, takže vývoj dál běží na Dockeru.

Tabulky není třeba vytvářet ručně. Migrace se spustí při každém nasazení na Vercelu
(skript `vercel-build` v `package.json`).

## 2. Claude API (Anthropic)

1. Na <https://console.anthropic.com> se zaregistrujte.
2. V _Settings → Billing_ dobijte kredit. Předplatné Claude Pro/Max k API nepatří, platí se zvlášť.
3. V _Settings → API Keys_ vytvořte klíč → `ANTHROPIC_API_KEY`.
4. Volitelně nastavte `ANTHROPIC_MODEL`. Výchozí je `claude-haiku-5-5` (0,10 / 0,50 USD za milion
   tokenů vstupu / výstupu, jedna odpověď vyjde zhruba na desetinu centu).

## 3. WhatsApp – Green API

Oficiální WhatsApp Business API umí skupiny jen pro ověřené firemní účty, proto
používám bránu Green API, která zpřístupní běžný WhatsApp účet přes HTTP.

> Automatizace přes neoficiální bránu je proti podmínkám WhatsAppu. Pro demo s pár
> zprávami denně je riziko malé, přesto doporučuji použít vedlejší číslo, ne hlavní.

1. Na <https://console.green-api.com> vytvořte instanci (tarif Developer je zdarma).
2. V detailu instance naskenujte QR kód: WhatsApp v telefonu → Propojená zařízení → Propojit zařízení.
3. Z detailu instance opište:
   - `apiUrl` → `GREEN_API_URL`
   - `idInstance` → `GREEN_API_INSTANCE_ID`
   - `apiTokenInstance` → `GREEN_API_TOKEN`
4. Ověřte propojení:

   ```bash
   npm run whatsapp status
   ```

5. V telefonu založte skupinu a přidejte do ní hodnotitele (čísla jsou v zadání).
6. Zjistěte ID skupiny a vložte ho do `WHATSAPP_GROUP_ID`:

   ```bash
   npm run whatsapp groups
   ```

7. Vymyslete tajný token pro webhook → `WHATSAPP_WEBHOOK_TOKEN`:

   ```bash
   openssl rand -hex 24
   ```

8. Pošlete zkušební zprávu:

   ```bash
   npm run whatsapp test
   ```

> Bezplatný tarif Developer pracuje jen se třemi chaty za měsíc. Skupina majitelů
> musí být mezi nimi, takže z propojeného účtu přes API nepište jinam.

## 4. E-maily – Resend (volitelné)

1. Na <https://resend.com> vytvořte API klíč → `RESEND_API_KEY`.
2. `EMAIL_FROM` nastavte na `Citováno <onboarding@resend.dev>`.

Bez ověřené vlastní domény Resend doručuje jen na e-mail, kterým jste se registrovali.
Pro demo to stačí (formulář vyplňte svým e-mailem). Pro ostrý provoz je potřeba doména.
Bez těchto proměnných aplikace e-maily neposílá a zapíše to do logu, vše ostatní funguje.

## 5. Tajemství aplikace

```bash
openssl rand -hex 24
```

Výsledek → `APP_SECRET` (sůl pro otisky IP adres).

Heslo do přehledu konverzací pro tým:

```bash
openssl rand -base64 18
```

Výsledek → `ADMIN_PASSWORD`. Na `/admin` se prohlížeč zeptá na jméno a heslo, jméno může
být libovolné. Bez této proměnné je přehled vypnutý.

## 6. Vercel

```bash
npx vercel login
npx vercel link --yes --project citovano
```

Proměnné z `.env.local` přenesete do Vercelu jedním příkazem (`DATABASE_URL` vynechává,
tu nastavil Neon v sekci 1):

```bash
for name in ANTHROPIC_API_KEY GREEN_API_URL GREEN_API_INSTANCE_ID GREEN_API_TOKEN WHATSAPP_GROUP_ID WHATSAPP_WEBHOOK_TOKEN APP_SECRET ADMIN_PASSWORD; do grep "^$name=" .env.local | cut -d= -f2- | tr -d '\n' | npx vercel env add "$name" --environment production --sensitive --force; done
```

Nasazení:

```bash
npx vercel deploy --prod
```

Při buildu proběhnou migrace databáze. `vercel.json` nastavuje framework Next.js a region
Frankfurt (`fra1`), aby funkce běžely vedle databáze. Projekt jde místo CLI napojit i na
repozitář na GitHubu (_Add New → Project_); pak se nasazuje každým pushem.

`NEXT_PUBLIC_SITE_URL` nastavovat nemusíte, použije se produkční doména projektu.

## 7. Propojení webhooku

Až web běží, řekněte bráně, kam má posílat zprávy ze skupiny:

```bash
npm run whatsapp webhook https://VASE-DOMENA.vercel.app
```

Nastavení se projeví do několika minut.

## 8. Kontrola

1. Na webu vyplňte formulář → do skupiny přijde „Nová poptávka“.
2. V chatu se zeptejte na slevu → do skupiny přijde „Asistent potřebuje poradit“.
3. Ve skupině na tu zprávu **odpovězte** (podržet zprávu → Odpovědět) → v chatu na webu
   se do pár vteřin objeví odpověď a do skupiny přijde potvrzení, co agent napsal.
4. Otevřete `/admin`, zadejte heslo → konverzace je v seznamu a v detailu jsou vidět i
   interní zprávy s týmem.
5. Volitelně: `npm run eval` (s klíčem Anthropic v `.env.local`) ověří chování agenta se
   skutečným modelem.

Kdyby něco nefungovalo, chyby jsou ve Vercelu v _Logs_ s předponami `[agent]`, `[whatsapp]`, `[email]`.

## 9. Vložení formuláře na web klienta (volitelné)

Na WordPressu přidejte blok „Vlastní HTML“ (ve Frameru komponentu Embed) a vložte:

```html
<script src="https://VASE-DOMENA.vercel.app/embed.js" async></script>
```

Formulář s chatem se objeví na místě bloku. Konverzace se ukládají stejně jako z hlavního
webu a tým o nich ví stejně. Vložení dovoluje `next.config.ts` (pravidlo pro `/embed`);
kdo chce povolit jen doménu klienta, nahradí tam `*` její adresou.

Anglickou verzi formuláře (`/en/embed`) zapne atribut `data-lang="en"`:

```html
<script src="https://VASE-DOMENA.vercel.app/embed.js" data-lang="en" async></script>
```

Bez atributu se načte česká verze.
