# Část B: zkušenosti s tvorbou webů

## S čím mám zkušenost

Jsem hlavně programátor. Weby a webové aplikace stavím nejčastěji vlastním kódem a hotové
platformy beru jako nástroj, po kterém sáhnu, když dává smysl pro klienta. Dělal jsem weby
pro klienty, pro zaměstnavatele, pro studentskou unii i jako vlastní projekty.

| Platforma | Zkušenost |
|---|---|
| Vlastní kód | Nejvíc. TypeScript (Next.js, Vue, Angular), Python (Django), PHP, C#. Na GitHubu mám od roku 2021 desítky repozitářů. |
| WordPress | Web festivalu Busfest ([busfest.cz](https://busfest.cz)), hudebního festivalu v jedoucích trolejbusech ve Zlíně. Dělal jsem ho celý. |
| Shopify | Zatím ne. |
| Framer, Webflow | Zatím ne. |

Pár příkladů z vlastního kódu, které jsou veřejně na mém GitHubu (`FilipDlouhy`):

- **Weby Studentské unie UTB** (reprezentační ples, seznamovák, galavečer, Průvodce studenta).
  Přepsal jsem jejich backendy z Laravelu do Djanga tak, aby zůstaly stejné adresy i formát
  dat a frontend se nemusel měnit. U plesu je to živá mapa sálu, prodej míst a administrace
  pro pořadatele, u průvodce obsah s vyhledáváním a správou v administraci.
- **Mapa parcel okresu Jičín.** Webová mapa nad katastrálními daty: čisté PHP, PostGIS
  a vektorové dlaždice. Hlavní práce byla, aby se mapa hýbala plynule i s velkým množstvím dat.
- **RunPulse.** Aplikace, která živě sleduje běžecké pásy ve fitku (Django, Angular,
  WebSockety, fronta zpráv).

Shopify, Framer a Webflow jsem zatím nepoužil a nebudu tvrdit opak. Začal bych tím, že si
v každém postavím jednu malou stránku od začátku do spuštění. Formulář s AI agentem z tohoto
úkolu jsem proto udělal tak, aby šel vložit na web v kterékoli z těchto platforem jedním
řádkem (`embed.js`). Na skutečném WordPressu to ale ověřené není, jen na cizí doméně.

## Jak postupuji od zadání po spuštění

1. **Zadání.** Nejdřív si ujasním, k čemu web je a co má návštěvník udělat. U tohoto úkolu
   jsem si před psaním nechal udělat rešerši tématu a prošel web ON BOARD, aby řešení sedělo
   na to, co firma opravdu dělá.
2. **Obsah a struktura.** Obsah držím na jednom místě. Tady je to jeden soubor, ze kterého se
   skládá stránka, znalosti agenta i strukturovaná data, takže agent nemůže říct jinou cenu,
   než jaká je na webu.
3. **Stavba.** Stavím po malých krocích a nechávám kód jednoduchý, abych ho uměl vysvětlit.
   Když přepisuji existující web, hlídám, aby se navenek nic nezměnilo (stejné adresy, stejná
   data), jako u webů studentské unie.
4. **Kontrola před spuštěním.** Automatické testy, mobil, formuláře, neplatné vstupy. Vnější
   služby si nejdřív nahradím napodobeninou, abych mohl testovat bez klíčů a bez útraty.
5. **Spuštění.** Nasazení, databáze, proměnné prostředí, migrace. Projekty mívám v Dockeru,
   aby šly spustit jedním příkazem i u někoho jiného.
6. **Po spuštění.** Otestuji nasazenou verzi znovu, protože část chyb se ukáže až tam. I tady
   to tak bylo: první test na produkci našel věci, které lokálně prošly.

## Co mě baví

- **Logika a napojení.** Když se spojí víc služeb do jednoho toku a funguje to. V tomto úkolu
  to byl moment, kdy odpověď napsaná ve WhatsApp skupině za pár vteřin dorazila zákazníkovi
  do chatu na webu.
- **Nasazení a provoz.** Mám rád, když věc běží na skutečné adrese, ne jen u mě na počítači.
- **Práce s AI nástroji.** Zadávat, kontrolovat a včas zastavit. Baví mě hledat, kde AI ušetří
  hodiny a kde naopak nadělá škodu.

## Co mě nebaví nebo mi jde pomaleji

- **Texty a obsah.** Psaní copy a shánění podkladů mi trvá nejdéle. První verzi si nechám
  napsat od AI a pak ji škrtám a přepisuji, dokud nezní jako od člověka.
- **Dokumentace.** Odkládám ji. Pomáhá mi psát ji průběžně a nechat si osnovu připravit od AI.
- **Vizuální editory.** Klikání v editoru mě baví míň než psaní kódu. Chápu ale, že klient
  si chce obsah upravovat sám a že u většiny zakázek je šablona a editor rychlejší a levnější
  cesta než vlastní kód. Je to věc, ve které se potřebuji zlepšit.

## Jak používám AI

Tento úkol je poctivý příklad: většinu kódu, testů i dokumentace napsal Claude Code. Moje
práce byla říct, co má vzniknout, rozhodnout o architektuře, kontrolovat výsledek a zastavit
ho, když šel špatným směrem. Záznamy konverzací jsou v [ai-konverzace/](ai-konverzace/README.md).

Kde mě AI zklamala nebo jsem ji musel opravit:

- První vzhled stránky vypadal jako typický web vygenerovaný AI, nechal jsem ho předělat.
- Agent si při testu dopočítal cenu s DPH, která v ceníku není. Odhalila to až sada modelových
  situací, opravilo to jedno pravidlo v promptu.
- Jedna nasazená verze nefungovala, i když AI tvrdila, že je hotovo. Od té doby chci po každém
  nasazení test na živém webu.

Z toho mám pravidlo: AI nevěřím, dokud to nevidím fungovat, a kód musí zůstat tak jednoduchý,
abych ho uměl vysvětlit bez ní.

## Co se chci naučit

- **Shopify, Framer a Webflow v praxi**, abych uměl klientovi vybrat platformu podle potřeby,
  ne podle toho, co znám.
- **Obsah a design**, tedy tu část webu, která rozhoduje o výsledku víc než kód a ve které
  jsem zatím nejslabší.
