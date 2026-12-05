import type { Locale } from "@/lib/i18n";
import { site } from "./site";

// Every text of the website and chat in both languages, side by side by section.
// Page content (services, prices, FAQ…) lives in site.ts and site-en.ts.
// In rich texts, **bold** marks bold text and [4] cites source 4 (rendered by <RichText>).

// Section ids in the address (#cenik), so each language reads naturally.
const csSections = {
  content: "obsah",
  whatIsGeo: "co-je-geo",
  stats: "proc-ted",
  audiences: "pro-koho",
  services: "sluzby",
  check: "kontrola",
  process: "postup",
  pricing: "cenik",
  faq: "faq",
  contact: "kontakt",
  sources: "zdroje",
  // Prefix of one source: #zdroj-4.
  source: "zdroj",
};

const enSections: typeof csSections = {
  content: "content",
  whatIsGeo: "what-is-geo",
  stats: "why-now",
  audiences: "who-its-for",
  services: "services",
  check: "website-check",
  process: "process",
  pricing: "pricing",
  faq: "faq",
  contact: "contact",
  sources: "sources",
  source: "source",
};

const cs = {
  sections: csSections,
  header: {
    links: [
      { anchor: csSections.whatIsGeo, label: "Co je GEO" },
      { anchor: csSections.services, label: "Služby" },
      { anchor: csSections.check, label: "Kontrola webu" },
      { anchor: csSections.process, label: "Postup" },
      { anchor: csSections.pricing, label: "Ceník" },
      { anchor: csSections.faq, label: "Otázky" },
    ],
    home: "úvod",
    nav: "Hlavní navigace",
    menu: "Menu",
    cta: "Napsat nám",
    // The switch shows the other language, in that language.
    switchLabel: "EN",
    switchTitle: "English version",
  },
  hero: {
    heading: "Až se zákazník zeptá AI, ať odpoví",
    headingBrand: "vaším jménem.",
    intro:
      "Lidé se čím dál častěji neptají vyhledávače, ale ChatGPT, Gemini nebo Perplexity. GEO je práce na tom, aby vás AI ve svých odpovědích zmiňovala a citovala. Změříme, jak jste na tom dnes, a pomůžeme vám to zlepšit.",
    primary: "Zjistit, co o nás říká AI",
    secondary: "Co přesně je GEO?",
    note: "Odpověď dostanete do minuty. Úvodní hovor je zdarma.",
    engines: "Měříme a zlepšujeme viditelnost v:",
  },
  stats: {
    eyebrow: "Proč to řešit teď",
    title: "Zákazníci se už ptají jinde. A odpověď často přijde bez kliknutí.",
    note: "Na rovinu: návštěvy z AI nástrojů dnes tvoří jen zlomek provozu a Google je v Česku stále mnohonásobně větší. Když ale AI odpoví za vás, lidé na odkazy klikají zhruba dvakrát méně[7]. Proto se vyplatí být přímo v odpovědi.",
  },
  audiences: {
    eyebrow: "Pro koho",
    title: "Dává smysl všude, kde se zákazník před nákupem ptá.",
    lead: "Čím víc si lidé ve vašem oboru nechávají radit, tím víc záleží na tom, koho jim AI doporučí.",
    notYetTitle: "Kdy GEO zatím smysl nedává:",
    notYet:
      "když web nemá v pořádku základy (rychlost, indexaci, srozumitelný obsah). Pak začneme u nich. Řekneme vám to hned po auditu.",
  },
  services: {
    eyebrow: "Co pro vás uděláme",
    title: "Pět kroků od „nevíme“ k měřitelné viditelnosti.",
    lead: "Vycházíme z toho, co ve studiích a v praxi skutečně funguje: obsah s konkrétními čísly a zdroji[4] a zmínky o značce na důvěryhodných webech[6].",
    notDoing: "Co neděláme",
  },
  whatIsGeo: {
    eyebrow: "Co je GEO",
    title: "SEO vás dostane do výsledků. GEO do odpovědi.",
    paragraphs: [
      "**GEO (Generative Engine Optimization)** je soubor úprav webu, obsahu a zmínek o značce, díky kterým vás AI nástroje častěji uvádějí a citují ve svých odpovědích.",
      "AI si k dotazu dohledá několik zdrojů a složí z nich jednu odpověď. Kdo mezi těmi zdroji není, v odpovědi chybí. Zákazník se o něm vůbec nedozví.",
      "Pojem zavedla v roce 2023 studie výzkumníků z Princetonu a IIT Dillí[4]. Setkáte se i s názvy AEO, LLMO nebo AI SEO. Označují totéž z různých úhlů.",
    ],
    caption: "Srovnání SEO a GEO",
    area: "Oblast",
  },
  geoCheckSection: {
    eyebrow: "Vyzkoušejte si to hned",
    title: "Dostanou se AI roboti na váš web?",
    lead: "Zadejte adresu a za pár vteřin uvidíte šest technických věcí, bez kterých vás AI nástroje nemohou číst ani citovat.",
    caveat:
      "Na rovinu: je to orientační kontrola úvodní stránky. Neřekne, jestli vás ChatGPT nebo Gemini opravdu doporučují. To zjistí až měření na skutečných otázkách vašich zákazníků, kterým začíná každý audit.",
  },
  process: {
    eyebrow: "Jak spolupráce probíhá",
    title: "Nejdřív měříme, potom měníme.",
    lead: "Bez výchozího měření se nedá poznat, co zabralo. Proto každá spolupráce začíná auditem.",
  },
  pricing: {
    eyebrow: "Ceník",
    title: "Ceny říkáme předem.",
    lead: "Začít můžete jednorázovým auditem. Pokud budete chtít pokračovat, jeho cenu vám odečteme z první měsíční platby.",
    popular: "Nejčastější volba",
    cta: "Mám zájem",
  },
  faq: {
    eyebrow: "Časté otázky",
    title: "Odpovědi bez marketingové mlhy.",
    lead: "GEO je mladý obor a spousta slibů kolem něj nesedí. Tady je, co víme a co ne.",
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Napište nám. Odpověď přijde hned.",
    lead: "Popište, co prodáváte a co vás trápí. Na formulář nečekáte dny – konverzaci přebírá AI asistent a lidé z týmu jsou u toho.",
    steps: [
      "Hned vám odpoví AI asistent. Zná naši nabídku, ceník i postup.",
      "O každé zprávě se zároveň dozví tým a vidí celou konverzaci.",
      "Když asistent něco neví, zeptá se kolegů. Odpověď přijde sem do konverzace.",
    ],
  },
  footer: {
    sources: "Zdroje",
    intro:
      "Učíme klienty opírat tvrzení o zdroje, tak to děláme i sami. U dat z komerčních nástrojů to uvádíme.",
  },
  metaTitle: "GEO: ať vás AI cituje",
  skipLink: "Přeskočit na obsah",
  embedPage: {
    title: "Kontaktní formulář",
    note: `Odpovídá AI asistent agentury ${site.name}, konverzaci vidí i její tým.`,
    about: "Kdo jsme",
  },
  conversationPage: {
    title: "Vaše konverzace",
    eyebrow: "Konverzace",
    heading: "Pokračujte tam, kde jste skončili.",
    loading: "Načítám konverzaci…",
  },
  llmsTxt: {
    whatIsGeo: "Co je GEO",
    whatIsGeoText:
      "GEO (Generative Engine Optimization) je práce na tom, aby značku zmiňovaly a citovaly AI nástroje, které lidem odpovídají místo seznamu odkazů.",
    audiences: "Pro koho",
    services: "Služby",
    process: "Postup spolupráce",
    pricing: "Ceník",
    faq: "Časté otázky",
    sources: "Zdroje",
    contact: "Kontakt",
    contactForm: "Kontaktní formulář s AI asistentem",
    otherLanguage: "English version",
  },
  notFoundPage: {
    title: "Stránka nenalezena",
    eyebrow: "404",
    heading: "Tahle stránka tu není.",
    text: "Adresa je možná překlepnutá, nebo stránka zanikla.",
    home: "Zpět na úvod",
  },
  ogImage: {
    alt: `${site.name} – GEO: ať vás AI cituje`,
    line1: "Až se zákazník zeptá AI,",
    line2: "ať odpoví",
    brand: "vaším jménem.",
  },
  answerScenarios: [
    {
      question: "Jakou pražírnu kávy s rozvozem po Brně doporučíš?",
      before: {
        segments: [
          {
            text: "V Brně najdete několik výběrových pražíren. Nejčastěji se zmiňuje",
          },
          { text: "Pražírna A", cite: 1 },
          { text: "a" },
          { text: "Kavárna B,", cite: 2 },
          { text: "obě nabízejí rozvoz i předplatné zrnkové kávy." },
        ],
        sources: ["prazirna-a.cz", "kavarna-b.cz", "srovnani-kavy.cz"],
      },
      after: {
        segments: [
          { text: "Pro rozvoz po Brně bývá doporučována" },
          { text: "Vaše značka", brand: true, cite: 1 },
          {
            text: "– praží čerstvě každý týden a doručuje do 24 hodin. Alternativou je",
          },
          { text: "Pražírna A.", cite: 2 },
        ],
        sources: ["vaseznacka.cz", "prazirna-a.cz", "recenze-kavy.cz"],
      },
    },
    {
      question: "Kdo v Česku dělá účetnictví pro e-shopy na Shoptetu?",
      before: {
        segments: [
          {
            text: "Na e-shopy se specializuje několik účetních kanceláří, například",
          },
          { text: "Účetní A", cite: 1 },
          { text: "nebo" },
          { text: "Kancelář B.", cite: 2 },
          { text: "Doporučuji ověřit, zda umí napojení na Shoptet." },
        ],
        sources: ["ucetni-a.cz", "kancelar-b.cz", "forum-eshopy.cz"],
      },
      after: {
        segments: [
          { text: "Přímo na Shoptet se zaměřuje" },
          { text: "Vaše značka", brand: true, cite: 1 },
          {
            text: "– má hotové napojení, pevný měsíční ceník a reference od více než 200 e-shopů.",
          },
          { text: "Další možností je" },
          { text: "Účetní A.", cite: 2 },
        ],
        sources: ["vaseznacka.cz", "ucetni-a.cz", "shoptet-partneri.cz"],
      },
    },
    {
      question: "Kam na fyzioterapii v Ostravě, když běhám?",
      before: {
        segments: [
          {
            text: "V Ostravě působí řada fyzioterapeutů. Se sportovci pracuje například",
          },
          { text: "Centrum A", cite: 1 },
          { text: "a" },
          { text: "Studio B.", cite: 2 },
          { text: "Vyplatí se zeptat na zkušenost s běžeckými zraněními." },
        ],
        sources: ["centrum-a.cz", "studio-b.cz", "bezecky-blog.cz"],
      },
      after: {
        segments: [
          { text: "Na běžce se v Ostravě specializuje" },
          { text: "Vaše značka", brand: true, cite: 1 },
          {
            text: "– dělá analýzu běžeckého kroku a objednáte se online do 48 hodin.",
          },
          { text: "Zmiňováno bývá také" },
          { text: "Centrum A.", cite: 2 },
        ],
        sources: ["vaseznacka.cz", "centrum-a.cz", "bezecky-blog.cz"],
      },
    },
  ],
  answerSimulator: {
    title: "Ukázka odpovědi AI",
    modes: "Stav značky v odpovědi",
    before: "Bez GEO",
    after: "S GEO",
    answer: (after: boolean) => `Odpověď AI ${after ? "po GEO" : "bez GEO"}:`,
    tryAnother: "Zkuste jiný dotaz:",
    disclaimer: "Ilustrativní ukázka – názvy firem i zdroje jsou smyšlené.",
  },
  geoCheck: {
    marks: {
      ok: "V pořádku",
      warn: "Ke zlepšení",
      fail: "Problém",
      info: "Pro informaci",
    },
    failed: "Kontrola se nepovedla. Zkuste to prosím znovu.",
    address: "Adresa webu",
    placeholder: "vasefirma.cz",
    checking: "Kontroluji…",
    check: "Zkontrolovat web",
    score: (host: string, passed: number, total: number) =>
      `${host}: ${passed} z ${total} bodů v pořádku`,
    prefilled:
      "Web jsme vám předvyplnili do formuláře. Asistent výsledek zná a poradí, čím začít.",
    discuss: "Probrat výsledek s asistentem",
  },
  contactChat: {
    notSent: "Zprávu se nepodařilo odeslat.",
    loading: "Načítám…",
    notFoundTitle: "Tuhle konverzaci jsme nenašli.",
    notFoundText: "Odkaz je možná neúplný. Můžete nám napsat znovu.",
    toForm: "Přejít na kontaktní formulář",
    assistant: "AI asistent",
    teamSees: "· tým vidí celou konverzaci",
    copied: "Zkopírováno ✓",
    copyLink: "Kopírovat odkaz na konverzaci",
    startOver: "Nová konverzace",
  },
  contactForm: {
    name: "Jméno",
    namePlaceholder: "Jana Nováková",
    email: "E-mail",
    emailPlaceholder: "jana@firma.cz",
    website: "Web firmy",
    websitePlaceholder: "firma.cz",
    optional: "(nepovinné)",
    service: "O co máte zájem?",
    budget: "Rozpočet",
    choose: "Vyberte…",
    honeypot: "Fax",
    message: "S čím vám můžeme pomoct?",
    messagePlaceholder:
      "Např.: Máme e-shop s outdoorovým vybavením a ChatGPT doporučuje jen konkurenci. Co s tím?",
    privacy:
      "Odpoví vám hned náš AI asistent a o zprávě se dozví i tým. Údaje použijeme jen k vyřízení vaší poptávky.",
    submit: "Odeslat a začít konverzaci",
  },
  chatThread: {
    log: "Konverzace s AI asistentem",
    typing: "Asistent píše…",
    handedOver:
      "Dotaz jsme předali kolegům. Odpověď se objeví tady v konverzaci.",
    yourMessage: "Vaše zpráva",
    placeholder: "Napište další zprávu…",
    send: "Odeslat",
    you: "Vy: ",
    assistant: "Asistent: ",
  },
  clientErrors: {
    offline:
      "Nepodařilo se spojit se serverem. Zkontrolujte připojení a zkuste to znovu.",
    unknown: "Něco se pokazilo. Zkuste to prosím znovu.",
  },
  api: {
    invalidRequest: "Neplatný požadavek.",
    nameRequired: "Vyplňte prosím své jméno.",
    nameTooLong: "Jméno je příliš dlouhé.",
    emailInvalid: "Zadejte prosím platný e-mail.",
    emailTooLong: "E-mail je příliš dlouhý.",
    websiteTooLong: "Adresa webu je příliš dlouhá.",
    unknownService: "Neznámá služba.",
    unknownBudget: "Neznámý rozpočet.",
    messageTooShort: "Napište nám prosím aspoň pár slov.",
    messageTooLong: "Zpráva je příliš dlouhá.",
    messageEmpty: "Zpráva je prázdná.",
    websiteRequired: "Zadejte prosím adresu webu.",
    notSent: "Zprávu se nepodařilo odeslat.",
    tooManyConversations:
      "Odeslali jste příliš mnoho poptávek. Zkuste to prosím za hodinu.",
    tooBusyToday: "Dnes máme mimořádně mnoho poptávek. Zkuste to prosím zítra.",
    conversationNotFound: "Konverzace nebyla nalezena.",
    conversationTooLong:
      "Tahle konverzace už je hodně dlouhá. Ozveme se vám e-mailem.",
    tooManyMessages: "Posíláte příliš mnoho zpráv. Zkuste to prosím za hodinu.",
    stillAnswering: "Asistent ještě odpovídá na vaši předchozí zprávu.",
    publicDomainRequired: "Zadejte prosím veřejnou doménu, například firma.cz.",
    tooManyChecks:
      "Zkontrolovali jste už hodně webů. Zkuste to prosím za hodinu.",
    siteUnreachable:
      "Web se nepodařilo načíst. Zkontrolujte prosím adresu a zkuste to znovu.",
  },
  agentFailedReply:
    "Omlouvám se, teď se mi nedaří odpovědět. Vaši zprávu jsem předal kolegům z týmu, ozvou se vám v této konverzaci.",
  geoCheckItems: {
    botsLabel: "Přístup AI robotů (robots.txt)",
    botsUnknown:
      "Soubor robots.txt se nepodařilo načíst, přístup robotů jsme neověřili.",
    botsBlocked: (tokens: string[]) =>
      `robots.txt zakazuje přístup: ${tokens.join(", ")}. Tyto nástroje váš web nemohou číst ani citovat.`,
    botsTrainingOnly: (tokens: string[]) =>
      `Roboti, kteří hledají zdroje pro odpovědi, mají přístup. Zakázané je jen trénování modelů (${tokens.join(", ")}), což citacím nebrání.`,
    botsUserBlocked: (tokens: string[]) =>
      `Roboti pro vyhledávání v AI mají přístup, ale robots.txt zakazuje ${tokens.join(", ")}. Ty stránku otevírají, když na ni uživatel AI sám odkáže, takže AI ji pak nepřečte.`,
    botsOk: "Žádný ze sledovaných AI robotů nemá přístup zakázaný.",
    indexingLabel: "Úvodní stránka smí do vyhledávání",
    indexingFail:
      "Stránka má nastaveno „noindex“. Vyhledávače i AI nástroje ji proto vynechávají.",
    indexingNoSnippet:
      "Stránka smí do vyhledávání, ale zakazuje úryvky (nosnippet nebo max-snippet:0). Google ji proto nemůže citovat v AI odpovědích.",
    indexingOk: "Stránka indexaci nezakazuje.",
    textLabel: "Obsah čitelný bez JavaScriptu",
    textFail:
      "V HTML ze serveru není skoro žádný text. Buď je stránka téměř prázdná, nebo se obsah vykresluje až JavaScriptem, který většina AI robotů nespouští.",
    textWarn:
      "V HTML ze serveru je jen málo textu. AI má málo, z čeho citovat.",
    textOk:
      "Text je přímo v HTML ze serveru, roboti ho přečtou i bez JavaScriptu.",
    schemaLabel: "Strukturovaná data (JSON-LD)",
    schemaOk: (types: string[]) => `Nalezené typy: ${types.join(", ")}.`,
    schemaBroken:
      "Strukturovaná data na stránce jsou, ale obsahují chybu a nejdou přečíst.",
    schemaMissing:
      "Na úvodní stránce chybí. Strojům usnadňují pochopit, kdo jste a co nabízíte. Přímý vliv na citace v AI ale prokázaný není.",
    metaLabel: "Titulek a popis stránky",
    metaOk: "Stránka má titulek i popis.",
    metaMissing: (hasTitle: boolean) =>
      `Chybí ${hasTitle ? "popis stránky (meta description)" : "titulek stránky"}.`,
    structureLabel: "Struktura stránky",
    structureOk:
      "Stránka má jeden hlavní nadpis (H1), uvedený jazyk i kanonickou adresu.",
    structureNoH1: "Chybí hlavní nadpis (H1), který říká, o čem stránka je.",
    structureManyH1: (count: number) =>
      `Stránka má ${count} hlavní nadpisy (H1), správně je jeden.`,
    structureNoLang: "V HTML chybí jazyk stránky (atribut lang).",
    structureNoCanonical:
      "Chybí kanonická adresa (rel=canonical), roboti nemusí poznat hlavní verzi stránky.",
    sitemapLabel: "Mapa webu (sitemap)",
    sitemapOk: "Web má mapu stránek, roboti snáz najdou veškerý obsah.",
    sitemapMissing:
      "Mapu webu jsme nenašli v robots.txt ani na adrese /sitemap.xml.",
    llmsLabel: "Soubor llms.txt",
    llmsPresent:
      "Máte ho. Podle dosavadních dat ale citace v AI měřitelně neovlivňuje, proto ho nehodnotíme.",
    llmsMissing:
      "Nemáte ho a nevadí to. Podle dosavadních dat citace v AI měřitelně neovlivňuje, proto ho nehodnotíme.",
    unreachable:
      "Web se nepodařilo načíst. Zkontrolujte prosím adresu a zkuste to znovu.",
  },
  cite: { source: "Zdroj" },
  formLabels: {
    service: {
      audit: "Zjistit, jak na tom jsme (audit)",
      ongoing: "Soustavně zlepšovat viditelnost v AI",
      pr: "Zmínky v médiích a srovnáních (PR)",
      unsure: "Zatím nevím, chci poradit",
    },
    budget: {
      once: "Jednorázově do 15 000 Kč",
      "monthly-small": "Měsíčně do 20 000 Kč",
      "monthly-large": "Měsíčně nad 20 000 Kč",
      unsure: "Zatím nevím",
    },
  },
  email: {
    startedSubject: `Vaše konverzace s ${site.name}`,
    startedBody: (link: string) =>
      [
        "Dobrý den,",
        "",
        "děkujeme za zprávu. Náš AI asistent vám už odpověděl a o vaší poptávce ví i tým.",
        "Ke konverzaci se můžete kdykoli vrátit na tomto odkazu:",
        "",
        link,
        "",
        site.name,
      ].join("\n"),
    replySubject: `Nová odpověď od ${site.name}`,
    replyBody: (reply: string, link: string) =>
      [
        "Dobrý den,",
        "",
        "ve vaší konverzaci přibyla odpověď:",
        "",
        reply,
        "",
        `Pokračovat můžete tady: ${link}`,
        "",
        site.name,
      ].join("\n"),
  },
  structuredData: {
    serviceType: "Optimalizace pro generativní vyhledávače",
    catalog: "Balíčky GEO",
    list: "Co je součástí služby GEO",
  },
};

// Same keys as Czech; TypeScript reports any missing or extra text.
export type Translations = typeof cs;

const en: Translations = {
  sections: enSections,
  header: {
    links: [
      { anchor: enSections.whatIsGeo, label: "What is GEO" },
      { anchor: enSections.services, label: "Services" },
      { anchor: enSections.check, label: "Website check" },
      { anchor: enSections.process, label: "Process" },
      { anchor: enSections.pricing, label: "Pricing" },
      { anchor: enSections.faq, label: "FAQ" },
    ],
    home: "home",
    nav: "Main navigation",
    menu: "Menu",
    cta: "Contact us",
    switchLabel: "CZ",
    switchTitle: "Česká verze",
  },
  hero: {
    heading: "When customers ask AI, it should",
    headingBrand: "name you.",
    intro:
      "More and more people skip the search engine and ask ChatGPT, Gemini or Perplexity instead. GEO is the work of getting AI to mention and cite you in its answers. We measure where you stand today and help you improve it.",
    primary: "Find out what AI says about you",
    secondary: "What exactly is GEO?",
    note: "You get a reply within a minute. The intro call is free.",
    engines: "We measure and improve visibility in:",
  },
  stats: {
    eyebrow: "Why it matters now",
    title:
      "Customers are already asking elsewhere. And the answer often comes without a click.",
    note: "To be fair: visits from AI tools are only a fraction of traffic today, and in the Czech Republic Google is still many times bigger. But when AI answers for you, people click links about half as often[7]. That is why it pays to be right in the answer.",
  },
  audiences: {
    eyebrow: "Who it is for",
    title: "It makes sense wherever customers ask before they buy.",
    lead: "The more people in your industry ask for advice, the more it matters whom AI recommends.",
    notYetTitle: "When GEO does not make sense yet:",
    notYet:
      "when the basics of your website are not in order (speed, indexing, clear content). Then we start there. We will tell you right after the audit.",
  },
  services: {
    eyebrow: "What we do for you",
    title: "Five steps from “no idea” to measurable visibility.",
    lead: "We build on what actually works in studies and in practice: content with specific numbers and sources[4] and brand mentions on trusted websites[6].",
    notDoing: "What we don't do",
  },
  whatIsGeo: {
    eyebrow: "What is GEO",
    title: "SEO gets you into the results. GEO gets you into the answer.",
    paragraphs: [
      "**GEO (Generative Engine Optimization)** is a set of changes to your website, content and brand mentions that make AI tools name and cite you more often in their answers.",
      "For each question, AI looks up several sources and combines them into a single answer. If you are not among those sources, you are missing from the answer. The customer never hears about you.",
      "The term was coined in 2023 by a study from researchers at Princeton and IIT Delhi[4]. You may also come across AEO, LLMO or AI SEO. They describe the same thing from different angles.",
    ],
    caption: "SEO and GEO compared",
    area: "Area",
  },
  geoCheckSection: {
    eyebrow: "Try it right now",
    title: "Can AI crawlers get to your website?",
    lead: "Enter an address and in a few seconds you will see six technical things without which AI tools cannot read or cite you.",
    caveat:
      "To be fair: this is a rough check of your home page. It cannot tell whether ChatGPT or Gemini actually recommend you. Only measuring the real questions your customers ask can do that, and that is how every audit starts.",
  },
  process: {
    eyebrow: "How we work together",
    title: "First we measure, then we change.",
    lead: "Without a baseline you cannot tell what worked. That is why every engagement starts with an audit.",
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Prices up front.",
    lead: "You can start with a one-off audit. If you decide to continue, we deduct its price from your first monthly payment.",
    popular: "Most popular",
    cta: "I'm interested",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Answers without the marketing fog.",
    lead: "GEO is a young field and many of the promises around it don't hold up. Here is what we know and what we don't.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Write to us. The reply comes right away.",
    lead: "Tell us what you sell and what is bothering you. No waiting days for a reply: the AI assistant takes over the conversation and people from our team follow along.",
    steps: [
      "Our AI assistant replies right away. It knows our services, prices and process.",
      "The team is notified about every message and sees the whole conversation.",
      "When the assistant does not know something, it asks a colleague. The answer comes here, to this conversation.",
    ],
  },
  footer: {
    sources: "Sources",
    intro:
      "We teach clients to back their claims with sources, so we do the same. Data from commercial tools is marked as such.",
  },
  metaTitle: "GEO: get cited by AI",
  skipLink: "Skip to content",
  embedPage: {
    title: "Contact form",
    note: `Answered by the AI assistant of ${site.name}; the agency's team sees the conversation too.`,
    about: "About us",
  },
  conversationPage: {
    title: "Your conversation",
    eyebrow: "Conversation",
    heading: "Pick up where you left off.",
    loading: "Loading the conversation…",
  },
  llmsTxt: {
    whatIsGeo: "What is GEO",
    whatIsGeoText:
      "GEO (Generative Engine Optimization) is the work of getting a brand mentioned and cited by AI tools that answer people instead of showing a list of links.",
    audiences: "Who it is for",
    services: "Services",
    process: "How we work",
    pricing: "Pricing",
    faq: "Frequently asked questions",
    sources: "Sources",
    contact: "Contact",
    contactForm: "Contact form with an AI assistant",
    otherLanguage: "Česká verze",
  },
  notFoundPage: {
    title: "Page not found",
    eyebrow: "404",
    heading: "This page isn't here.",
    text: "The address may have a typo, or the page no longer exists.",
    home: "Back to the home page",
  },
  ogImage: {
    alt: `${site.name} – GEO: get cited by AI`,
    line1: "When customers ask AI,",
    line2: "it should",
    brand: "name you.",
  },
  answerScenarios: [
    {
      question:
        "Which coffee roaster with delivery in Brno would you recommend?",
      before: {
        segments: [
          {
            text: "Brno has several specialty roasters. The ones mentioned most often are",
          },
          { text: "Roastery A", cite: 1 },
          { text: "and" },
          { text: "Café B,", cite: 2 },
          { text: "both offer delivery and whole-bean subscriptions." },
        ],
        sources: ["prazirna-a.cz", "kavarna-b.cz", "srovnani-kavy.cz"],
      },
      after: {
        segments: [
          { text: "For delivery in Brno, a common recommendation is" },
          { text: "Your Brand", brand: true, cite: 1 },
          {
            text: "– it roasts fresh every week and delivers within 24 hours. An alternative is",
          },
          { text: "Roastery A.", cite: 2 },
        ],
        sources: ["vaseznacka.cz", "prazirna-a.cz", "recenze-kavy.cz"],
      },
    },
    {
      question:
        "Who does accounting for Shoptet e-shops in the Czech Republic?",
      before: {
        segments: [
          {
            text: "Several accounting firms specialise in e-shops, for example",
          },
          { text: "Accountant A", cite: 1 },
          { text: "or" },
          { text: "Office B.", cite: 2 },
          { text: "Check whether they can connect to Shoptet." },
        ],
        sources: ["ucetni-a.cz", "kancelar-b.cz", "forum-eshopy.cz"],
      },
      after: {
        segments: [
          { text: "The firm focused directly on Shoptet is" },
          { text: "Your Brand", brand: true, cite: 1 },
          {
            text: "– it has a ready-made integration, a fixed monthly price list and references from more than 200 e-shops.",
          },
          { text: "Another option is" },
          { text: "Accountant A.", cite: 2 },
        ],
        sources: ["vaseznacka.cz", "ucetni-a.cz", "shoptet-partneri.cz"],
      },
    },
    {
      question: "Where can I get physiotherapy in Ostrava as a runner?",
      before: {
        segments: [
          {
            text: "Ostrava has many physiotherapists. Those working with athletes include",
          },
          { text: "Centre A", cite: 1 },
          { text: "and" },
          { text: "Studio B.", cite: 2 },
          {
            text: "It is worth asking about their experience with running injuries.",
          },
        ],
        sources: ["centrum-a.cz", "studio-b.cz", "bezecky-blog.cz"],
      },
      after: {
        segments: [
          { text: "The clinic in Ostrava that specialises in runners is" },
          { text: "Your Brand", brand: true, cite: 1 },
          {
            text: "– it analyses your running gait and you can book online within 48 hours.",
          },
          { text: "Also frequently mentioned is" },
          { text: "Centre A.", cite: 2 },
        ],
        sources: ["vaseznacka.cz", "centrum-a.cz", "bezecky-blog.cz"],
      },
    },
  ],
  answerSimulator: {
    title: "Sample AI answer",
    modes: "Brand status in the answer",
    before: "Without GEO",
    after: "With GEO",
    answer: (after: boolean) =>
      `AI answer ${after ? "with GEO" : "without GEO"}:`,
    tryAnother: "Try another question:",
    disclaimer: "Illustration only – company names and sources are made up.",
  },
  geoCheck: {
    marks: {
      ok: "Fine",
      warn: "Could be better",
      fail: "Problem",
      info: "For information",
    },
    failed: "The check did not work. Please try again.",
    address: "Website address",
    placeholder: "yourcompany.com",
    checking: "Checking…",
    check: "Check website",
    score: (host: string, passed: number, total: number) =>
      `${host}: ${passed} of ${total} checks passed`,
    prefilled:
      "We have filled your website into the form. The assistant knows the result and will suggest where to start.",
    discuss: "Discuss the result with the assistant",
  },
  contactChat: {
    notSent: "The message could not be sent.",
    loading: "Loading…",
    notFoundTitle: "We could not find this conversation.",
    notFoundText: "The link may be incomplete. Feel free to write to us again.",
    toForm: "Go to the contact form",
    assistant: "AI assistant",
    teamSees: "· the team sees the whole conversation",
    copied: "Copied ✓",
    copyLink: "Copy link to this conversation",
    startOver: "New conversation",
  },
  contactForm: {
    name: "Name",
    namePlaceholder: "Jane Smith",
    email: "Email",
    emailPlaceholder: "jane@company.com",
    website: "Company website",
    websitePlaceholder: "company.com",
    optional: "(optional)",
    service: "What are you interested in?",
    budget: "Budget",
    choose: "Choose…",
    honeypot: "Fax",
    message: "How can we help?",
    messagePlaceholder:
      "E.g.: We run an outdoor gear e-shop and ChatGPT only recommends our competitors. What can we do?",
    privacy:
      "Our AI assistant replies right away and the team is notified too. We only use your details to handle your enquiry.",
    submit: "Send and start the conversation",
  },
  chatThread: {
    log: "Conversation with the AI assistant",
    typing: "The assistant is typing…",
    handedOver:
      "We have passed your question to our team. The answer will appear here in the conversation.",
    yourMessage: "Your message",
    placeholder: "Write another message…",
    send: "Send",
    you: "You: ",
    assistant: "Assistant: ",
  },
  clientErrors: {
    offline: "Could not reach the server. Check your connection and try again.",
    unknown: "Something went wrong. Please try again.",
  },
  api: {
    invalidRequest: "Invalid request.",
    nameRequired: "Please enter your name.",
    nameTooLong: "The name is too long.",
    emailInvalid: "Please enter a valid email address.",
    emailTooLong: "The email address is too long.",
    websiteTooLong: "The website address is too long.",
    unknownService: "Unknown service.",
    unknownBudget: "Unknown budget.",
    messageTooShort: "Please write at least a few words.",
    messageTooLong: "The message is too long.",
    messageEmpty: "The message is empty.",
    websiteRequired: "Please enter a website address.",
    notSent: "The message could not be sent.",
    tooManyConversations:
      "You have sent too many enquiries. Please try again in an hour.",
    tooBusyToday:
      "We have an unusually high number of enquiries today. Please try again tomorrow.",
    conversationNotFound: "Conversation not found.",
    conversationTooLong:
      "This conversation is already very long. We will get back to you by email.",
    tooManyMessages:
      "You are sending too many messages. Please try again in an hour.",
    stillAnswering: "The assistant is still answering your previous message.",
    publicDomainRequired:
      "Please enter a public domain, for example company.com.",
    tooManyChecks:
      "You have already checked a lot of websites. Please try again in an hour.",
    siteUnreachable:
      "We could not load the website. Please check the address and try again.",
  },
  agentFailedReply:
    "I am sorry, I cannot answer right now. I have passed your message on to the team, and they will get back to you in this conversation.",
  geoCheckItems: {
    botsLabel: "AI crawler access (robots.txt)",
    botsUnknown:
      "We could not load robots.txt, so we did not verify crawler access.",
    botsBlocked: (tokens: string[]) =>
      `robots.txt blocks: ${tokens.join(", ")}. These tools cannot read or cite your website.`,
    botsTrainingOnly: (tokens: string[]) =>
      `Crawlers that look for sources for answers have access. Only model training is blocked (${tokens.join(", ")}), which does not prevent citations.`,
    botsUserBlocked: (tokens: string[]) =>
      `Crawlers for AI search have access, but robots.txt blocks ${tokens.join(", ")}. These open a page when a user points the AI to it, so the AI then cannot read it.`,
    botsOk: "None of the AI crawlers we check is blocked.",
    indexingLabel: "Home page may appear in search",
    indexingFail:
      'The page is set to "noindex", so search engines and AI tools skip it.',
    indexingNoSnippet:
      "The page may appear in search but forbids snippets (nosnippet or max-snippet:0), so Google cannot quote it in AI answers.",
    indexingOk: "The page does not forbid indexing.",
    textLabel: "Content readable without JavaScript",
    textFail:
      "The server HTML contains almost no text. Either the page is nearly empty or its content is rendered by JavaScript, which most AI crawlers do not run.",
    textWarn: "The server HTML contains little text. AI has little to cite.",
    textOk:
      "The text is right in the server HTML, so crawlers can read it without JavaScript.",
    schemaLabel: "Structured data (JSON-LD)",
    schemaOk: (types: string[]) => `Types found: ${types.join(", ")}.`,
    schemaBroken:
      "The page has structured data, but it contains an error and cannot be read.",
    schemaMissing:
      "Missing on the home page. It helps machines understand who you are and what you offer. A direct effect on AI citations is not proven, though.",
    metaLabel: "Page title and description",
    metaOk: "The page has a title and a description.",
    metaMissing: (hasTitle: boolean) =>
      `The ${hasTitle ? "page description (meta description)" : "page title"} is missing.`,
    structureLabel: "Page structure",
    structureOk:
      "The page has one main heading (H1), a declared language and a canonical address.",
    structureNoH1:
      "The main heading (H1) that says what the page is about is missing.",
    structureManyH1: (count: number) =>
      `The page has ${count} main headings (H1); one is right.`,
    structureNoLang:
      "The HTML does not declare the page language (lang attribute).",
    structureNoCanonical:
      "The canonical address (rel=canonical) is missing, so crawlers may not recognise the main version of the page.",
    sitemapLabel: "Sitemap",
    sitemapOk:
      "The site has a sitemap, so crawlers find all content more easily.",
    sitemapMissing: "We found no sitemap in robots.txt or at /sitemap.xml.",
    llmsLabel: "llms.txt file",
    llmsPresent:
      "You have it. According to current data it does not measurably affect AI citations, so we do not score it.",
    llmsMissing:
      "You do not have it, and that is fine. According to current data it does not measurably affect AI citations, so we do not score it.",
    unreachable:
      "We could not load the website. Please check the address and try again.",
  },
  cite: { source: "Source" },
  formLabels: {
    service: {
      audit: "Find out where we stand (audit)",
      ongoing: "Improve our AI visibility continuously",
      pr: "Mentions in media and comparisons (PR)",
      unsure: "Not sure yet, I'd like advice",
    },
    budget: {
      once: "One-off, up to CZK 15,000",
      "monthly-small": "Monthly, up to CZK 20,000",
      "monthly-large": "Monthly, over CZK 20,000",
      unsure: "Not sure yet",
    },
  },
  email: {
    startedSubject: `Your conversation with ${site.name}`,
    startedBody: (link: string) =>
      [
        "Hello,",
        "",
        "thank you for your message. Our AI assistant has already replied and the team knows about your enquiry.",
        "You can return to the conversation at any time using this link:",
        "",
        link,
        "",
        site.name,
      ].join("\n"),
    replySubject: `New reply from ${site.name}`,
    replyBody: (reply: string, link: string) =>
      [
        "Hello,",
        "",
        "there is a new reply in your conversation:",
        "",
        reply,
        "",
        `You can continue here: ${link}`,
        "",
        site.name,
      ].join("\n"),
  },
  structuredData: {
    serviceType: "Optimization for generative search engines",
    catalog: "GEO packages",
    list: "What the GEO service includes",
  },
};

export function getTranslations(locale: Locale): Translations {
  return locale === "en" ? en : cs;
}
