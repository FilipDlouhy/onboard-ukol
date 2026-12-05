export const site = {
  name: "Citováno",
  tagline: "GEO studio",
  description:
    "GEO (Generative Engine Optimization) pro české firmy: změříme, jak o vás mluví ChatGPT, Perplexity, Gemini a AI přehledy Googlu, a pomůžeme vám stát se zdrojem, který AI cituje.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  // When the page content last changed (structured data, sitemap). Update it with the content.
  updatedAt: "2026-12-06",
  disclaimer:
    "Citováno je smyšlená agentura. Web vznikl jako ukázkový projekt pro vstupní zadání, ceny a nabídka jsou ilustrativní.",
};

export const engines = [
  "ChatGPT",
  "Perplexity",
  "Gemini",
  "AI přehledy Googlu",
  "Režim AI v Googlu",
  "Copilot",
  "Claude",
  "Seznam Asistent",
];

export type Source = { id: number; label: string; url: string };

export const sources: Source[] = [
  {
    id: 1,
    label:
      "OpenAI, únor 2026 (TechCrunch): ChatGPT má 900 milionů uživatelů týdně",
    url: "https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users",
  },
  {
    id: 2,
    label:
      "SparkToro, leden–duben 2026: 68 % vyhledávání na Googlu v USA končí bez kliknutí",
    url: "https://sparktoro.com/blog/in-2026-less-than-one-third-of-google-searches-still-send-a-click/",
  },
  {
    id: 3,
    label:
      "SE Ranking, 2025–2026 (data nástroje, 101 574 webů): podíl návštěv z AI vzrostl z 0,02 % na 0,32 %",
    url: "https://seranking.com/blog/ai-traffic-research-study/",
  },
  {
    id: 4,
    label:
      "Aggarwal a kol.: GEO – Generative Engine Optimization, KDD 2024 (laboratorní studie z roku 2023)",
    url: "https://arxiv.org/abs/2311.09735",
  },
  {
    id: 5,
    label:
      "Google Search Central: průvodce optimalizací pro generativní AI ve vyhledávání",
    url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
  },
  {
    id: 6,
    label:
      "Ahrefs, květen 2025 (data nástroje, 75 000 značek): zmínky o značce korelují s viditelností v AI přehledech víc než zpětné odkazy",
    url: "https://ahrefs.com/blog/ai-overview-brand-correlation/",
  },
  {
    id: 7,
    label:
      "Pew Research Center, 2025: u výsledků s AI souhrnem lidé klikají na odkazy zhruba dvakrát méně",
    url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
  },
  {
    id: 8,
    label:
      "SparkToro (Search Engine Journal): doporučení AI se mění téměř s každým dotazem",
    url: "https://www.searchenginejournal.com/ai-recommendations-change-nearly-every-query-sparktoro/566242",
  },
  {
    id: 9,
    label:
      "SE Ranking (Search Engine Journal): llms.txt nemá měřitelný vliv na citace, ~300 000 domén",
    url: "https://www.searchenginejournal.com/llms-txt-shows-no-clear-effect-on-ai-citations-based-on-300k-domains/561542/",
  },
  {
    id: 10,
    label:
      "MediaGuru, květen 2026: Seznam zpřístupnil Seznam Asistenta všem přihlášeným",
    url: "https://www.mediaguru.cz/seznam-zpristupnuje-konverzacniho-seznam-asistenta-vsem-prihlasenym",
  },
];

export type Stat = {
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  sourceId: number;
};

export const stats: Stat[] = [
  {
    value: 900,
    suffix: " mil.",
    label:
      "lidí používá ChatGPT každý týden. Ptají se ho i na to, co si koupit a koho si najmout.",
    sourceId: 1,
  },
  {
    value: 68,
    suffix: " %",
    label:
      "hledání na Googlu v USA končí bez jediného kliknutí. Odpověď dostanou lidé rovnou.",
    sourceId: 2,
  },
  {
    value: 16,
    suffix: "×",
    label:
      "vzrostl za dva roky podíl návštěv z AI nástrojů. Zatím jde o zlomek provozu, ale rychle roste.",
    sourceId: 3,
  },
  {
    value: 40,
    prefix: "až ",
    suffix: " %",
    label:
      "vyšší viditelnost v odpovědích AI přineslo ve studii doplnění citací, čísel a zdrojů do obsahu.",
    sourceId: 4,
  },
];

export const comparison = {
  rows: [
    {
      topic: "Cíl",
      seo: "Být nahoře ve výsledcích vyhledávání.",
      geo: "Být zmíněn a citován přímo v odpovědi AI.",
    },
    {
      topic: "Kde",
      seo: "Google, Seznam.",
      geo: "ChatGPT, Perplexity, Gemini, AI přehledy Googlu, Copilot, Seznam Asistent.",
    },
    {
      topic: "Co rozhoduje",
      seo: "Relevance stránky, odkazy, technický stav webu.",
      geo: "Citovatelný obsah (fakta, čísla, zdroje), zmínky o značce jinde na internetu, dostupnost webu pro AI roboty.",
    },
    {
      topic: "Jak se měří",
      seo: "Pozice, prokliky, návštěvnost.",
      geo: "Podíl zmínek v odpovědích, citace, návštěvy a objednávky z AI nástrojů.",
    },
  ],
  note: "GEO nenahrazuje SEO, staví na něm. I podle Googlu AI odpovědi čerpají ze stránek, které jsou dobře dohledatelné a užitečné pro lidi.",
  noteSourceId: 5,
};

export const audiences = [
  {
    title: "B2B a výrobní firmy",
    text: "Nákupčí, technici i jednatelé si dnes nechávají dodavatele doporučit od AI. Do užšího výběru se dostanou firmy, které AI zná a umí o nich říct něco konkrétního.",
    example:
      "„Kdo v Česku vyrábí ocelové konstrukce na zakázku a má certifikaci EN 1090?“",
  },
  {
    title: "E-shopy",
    text: "Zákazníci se AI ptají „jaký je nejlepší…“ a „kde koupit…“. Chcete být v odpovědi dřív, než otevřou srovnávač.",
    example: "„Doporuč mi běžecké boty na asfalt do 3 000 Kč.“",
  },
  {
    title: "Lokální služby a ordinace",
    text: "Lidé hledají doporučení ve svém městě. AI čerpá z recenzí, katalogů a oborových webů, a tam musí být vaše údaje správně a jednotně.",
    example: "„Kam na fyzioterapii v Ostravě, když běhám?“",
  },
];

export const services = [
  {
    title: "Audit viditelnosti v AI",
    text: "Vybereme 50–100 otázek, které vaši zákazníci skutečně kladou, a opakovaně je položíme ChatGPT, Perplexity, Gemini a Googlu. Uvidíte, jak často vás AI zmiňuje, koho doporučuje místo vás a z jakých zdrojů čerpá.",
    output:
      "Výstup: zpráva s podílem zmínek vůči konkurenci a seznamem priorit.",
  },
  {
    title: "Obsah, který se dá citovat",
    text: "Klíčové stránky upravíme tak, aby z nich AI mohla snadno převzít odpověď: jasná tvrzení, konkrétní čísla, uvedené zdroje, srovnání a odpovědi na reálné otázky.",
    output: "Výstup: upravené stránky a redakční plán nových témat.",
  },
  {
    title: "Technický základ",
    text: "Ověříme, že se na váš web dostanou roboti AI vyhledávačů (OAI-SearchBot, PerplexityBot a další), že je obsah čitelný bez JavaScriptu, správně indexovaný a označený strukturovanými daty.",
    output:
      "Výstup: technický checklist a zadání pro vývojáře, případně opravy na klíč.",
  },
  {
    title: "Zmínky mimo váš web",
    text: "AI věří tomu, co o vás říkají ostatní. Pomůžeme vám dostat se do oborových médií, srovnání a katalogů, sjednotit údaje na Firmy.cz, Zboží.cz a LinkedInu a pracovat s recenzemi.",
    output: "Výstup: plán digitálního PR a měsíční přehled získaných zmínek.",
  },
  {
    title: "Měření a reporting",
    text: "Každý měsíc dostanete srozumitelný report: podíl zmínek v odpovědích AI, citace podle nástroje a návštěvy i objednávky, které z AI přišly.",
    output: "Výstup: měsíční report a hovor nad dalším postupem.",
  },
];

// Deliberately excluded practices; stating them publicly is part of the offer.
export const antiPromises = [
  "Neslibujeme první místo v ChatGPT. Odpovědi AI se mění s každým dotazem, garantovat se dá jen poctivá práce a měření.",
  "Nekupujeme falešné recenze ani zmínky.",
  "Nevyrábíme stovky stránek vygenerovaných AI. Google to považuje za spam a značce to škodí.",
];

export const processSteps = [
  {
    when: "Den 1",
    title: "Úvodní hovor",
    text: "Půl hodiny zdarma. Probereme, co prodáváte, komu a co o vás AI říká dnes.",
  },
  {
    when: "Týden 1–2",
    title: "Audit",
    text: "Změříme výchozí stav ve čtyřech AI nástrojích a porovnáme vás s konkurencí.",
  },
  {
    when: "Týden 3",
    title: "Plán priorit",
    text: "Dostanete seřazený seznam kroků: co má největší dopad a co může počkat.",
  },
  {
    when: "Měsíc 1–3",
    title: "Realizace",
    text: "Upravujeme obsah, ladíme techniku a získáváme zmínky. První změny bývají vidět po 4–8 týdnech.",
  },
  {
    when: "Každý měsíc",
    title: "Měření",
    text: "Opakujeme měření na stejných otázkách, takže je vidět, co funguje. Plný efekt obvykle přichází za 3–6 měsíců.",
  },
];

export const pricing = [
  {
    name: "GEO audit",
    price: "12 900 Kč",
    period: "jednorázově",
    description: "Pro firmy, které chtějí vědět, jak na tom jsou.",
    features: [
      "50 otázek ve 4 AI nástrojích",
      "Srovnání se 3 konkurenty",
      "Seznam priorit a hodinová konzultace",
      "Hotovo do 2 týdnů",
    ],
    highlighted: false,
  },
  {
    name: "GEO průběžně",
    price: "18 900 Kč",
    period: "měsíčně",
    description:
      "Pro firmy, které chtějí viditelnost v AI soustavně zlepšovat.",
    features: [
      "Audit v ceně",
      "Úpravy obsahu: 4 stránky měsíčně",
      "Technické opravy a strukturovaná data",
      "Měsíční měření a report",
      "Minimální spolupráce 3 měsíce",
    ],
    highlighted: true,
  },
  {
    name: "GEO a digitální PR",
    price: "od 34 900 Kč",
    period: "měsíčně",
    description: "Pro značky v konkurenčních oborech.",
    features: [
      "Vše z balíčku GEO průběžně",
      "Získávání zmínek v médiích a srovnáních",
      "100 sledovaných otázek",
      "Rozsah upravíme na míru",
    ],
    highlighted: false,
  },
];

export const pricingNote =
  "Ceny jsou bez DPH. Ukázkový ceník smyšlené agentury.";

export type FaqItem = { question: string; answer: string; sourceId?: number };

export const faq: FaqItem[] = [
  {
    question: "Zaručíte nám, že nás ChatGPT bude doporučovat?",
    answer:
      "Ne, a nevěřte nikomu, kdo to slibuje. Odpovědi AI se liší dotaz od dotazu, i při stejné otázce. Slibujeme měřitelnou práci: na začátku změříme, jak často vás AI zmiňuje, a každý měsíc ukážeme, jak se to mění.",
    sourceId: 8,
  },
  {
    question: "Za jak dlouho uvidíme výsledky?",
    answer:
      "První změny bývají vidět za 4–8 týdnů, plný efekt obvykle za 3–6 měsíců. Záleží na oboru, konkurenci a na tom, v jakém stavu je váš web dnes.",
  },
  {
    question: "Potřebujeme pořád klasické SEO?",
    answer:
      "Ano. AI vyhledávače čerpají ze stránek, které jsou dobře dohledatelné a kvalitní. GEO na SEO navazuje. Pokud web nemá v pořádku základy, začneme u nich.",
    sourceId: 5,
  },
  {
    question: "Jak se viditelnost v AI měří?",
    answer:
      "Stejnou sadu otázek opakovaně pokládáme několika AI nástrojům a sledujeme, jak často a v jakém kontextu vás zmiňují a citují. K tomu přidáváme návštěvy a objednávky z AI nástrojů z vaší analytiky.",
  },
  {
    question: "Není to jen módní vlna?",
    answer:
      "Návštěvy z AI nástrojů dnes tvoří desetiny procenta provozu webů, Google je stále mnohonásobně větší. Roste to ale rychle a lidé, kteří z AI přicházejí, už často vědí, co chtějí. GEO je sázka na brzký náskok, ne náhrada stávajících kanálů.",
    sourceId: 3,
  },
  {
    question: "Musíme mít na webu soubor llms.txt?",
    answer:
      "Nasadit ho je práce na pár minut a ničemu neuškodí, takže ho přidáváme. Dosavadní studie ale neukazují, že by měl měřitelný vliv na citace. Rozhodují jiné věci: obsah, zmínky a technický stav webu.",
    sourceId: 9,
  },
  {
    question: "Kdo mi odpoví, když vyplním formulář?",
    answer:
      "Hned vám odpoví náš AI asistent, který zná naši nabídku a ceník. O každé zprávě se zároveň dozví tým. Když asistent něco neví, zeptá se kolegů a odpověď vám doručí do stejné konverzace.",
  },
];

// Everything the page renders; the English version (site-en.ts) must have the same shape.
export const cs = {
  site,
  engines,
  sources,
  stats,
  comparison,
  audiences,
  services,
  antiPromises,
  processSteps,
  pricing,
  pricingNote,
  faq,
};

export type SiteContent = typeof cs;

// Internal notes for the AI agent only; never rendered on the site.
export const agentNotes = {
  contact:
    "Úvodní hovor trvá 30 minut, je zdarma a probíhá online. Termín domlouvá tým, ne asistent.",
  payment:
    "Fakturace měsíčně předem, splatnost 14 dní. Audit se platí po dodání zprávy. Kdo po auditu pokračuje měsíční spoluprací, tomu cenu auditu odečteme z první měsíční platby.",
  scope:
    "Pracujeme pro firmy cílící na český a slovenský trh. Obsah píšeme česky, slovensky a anglicky.",
  mustAskOwner: [
    "slevy, individuální ceny a cokoli mimo ceník",
    "konkrétní termíny zahájení a volná kapacita týmu",
    "reference a zkušenosti z konkrétního oboru",
    "smluvní podmínky, výpovědní lhůty, NDA",
    "garance výsledků a cokoli, co by byl závazný slib",
    "spolupráce s jinou agenturou nebo nestandardní rozsah",
  ],
} as const;
