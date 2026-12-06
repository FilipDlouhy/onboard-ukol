import { cs, type SiteContent } from "./site";

// English version of site.ts. Same structure and source numbers; prices stay in Czech crowns.
export const en: SiteContent = {
  site: {
    ...cs.site,
    tagline: "GEO studio",
    description:
      "GEO (Generative Engine Optimization) for Czech companies: we measure how ChatGPT, Perplexity, Gemini and Google's AI Overviews talk about you, and help you become a source that AI cites.",
    disclaimer:
      "Citováno is a fictional agency. This website was built as a sample project for a job assignment; prices and services are illustrative.",
  },

  engines: [
    "ChatGPT",
    "Perplexity",
    "Gemini",
    "Google AI Overviews",
    "Google AI Mode",
    "Copilot",
    "Claude",
    "Seznam Asistent",
  ],

  sources: [
    {
      id: 1,
      label:
        "OpenAI, February 2026 (TechCrunch): ChatGPT has 900 million weekly users",
      url: cs.sources[0].url,
    },
    {
      id: 2,
      label:
        "SparkToro, January–April 2026: 68% of Google searches in the US end without a click",
      url: cs.sources[1].url,
    },
    {
      id: 3,
      label:
        "SE Ranking, 2025–2026 (tool data, 101,574 websites): the share of visits from AI grew from 0.02% to 0.32%",
      url: cs.sources[2].url,
    },
    {
      id: 4,
      label:
        "Aggarwal et al.: GEO – Generative Engine Optimization, KDD 2024 (lab study from 2023)",
      url: cs.sources[3].url,
    },
    {
      id: 5,
      label:
        "Google Search Central: guide to optimizing for generative AI in Search",
      url: cs.sources[4].url,
    },
    {
      id: 6,
      label:
        "Ahrefs, May 2025 (tool data, 75,000 brands): brand mentions correlate with AI Overview visibility more than backlinks do",
      url: cs.sources[5].url,
    },
    {
      id: 7,
      label:
        "Pew Research Center, 2025: people click links about half as often when an AI summary appears",
      url: cs.sources[6].url,
    },
    {
      id: 8,
      label:
        "SparkToro (Search Engine Journal): AI recommendations change with almost every query",
      url: cs.sources[7].url,
    },
    {
      id: 9,
      label:
        "SE Ranking (Search Engine Journal): llms.txt has no measurable effect on citations, ~300,000 domains",
      url: cs.sources[8].url,
    },
    {
      id: 10,
      label:
        "MediaGuru, May 2026: Seznam opened Seznam Asistent to all signed-in users",
      url: cs.sources[9].url,
    },
  ],

  stats: [
    {
      value: 900,
      suffix: "M",
      label:
        "people use ChatGPT every week. They also ask it what to buy and whom to hire.",
      sourceId: 1,
    },
    {
      value: 68,
      suffix: "%",
      label:
        "of Google searches in the US end without a single click. People get the answer right away.",
      sourceId: 2,
    },
    {
      value: 16,
      suffix: "×",
      label:
        "growth in the share of visits from AI tools over two years. Still a fraction of traffic, but rising fast.",
      sourceId: 3,
    },
    {
      value: 40,
      prefix: "up to ",
      suffix: "%",
      label:
        "higher visibility in AI answers came from adding quotes, statistics and sources to content in the study.",
      sourceId: 4,
    },
  ],

  comparison: {
    rows: [
      {
        topic: "Goal",
        seo: "Rank high in search results.",
        geo: "Be mentioned and cited directly in the AI answer.",
      },
      {
        topic: "Where",
        seo: "Google, Seznam.",
        geo: "ChatGPT, Perplexity, Gemini, Google AI Overviews, Copilot, Seznam Asistent.",
      },
      {
        topic: "What matters",
        seo: "Page relevance, links, technical health of the site.",
        geo: "Citable content (facts, numbers, sources), brand mentions elsewhere on the web, access for AI crawlers.",
      },
      {
        topic: "How it is measured",
        seo: "Rankings, clicks, traffic.",
        geo: "Share of mentions in answers, citations, visits and orders from AI tools.",
      },
    ],
    note: "GEO does not replace SEO, it builds on it. Even according to Google, AI answers draw on pages that are easy to find and useful to people.",
    noteSourceId: 5,
  },

  audiences: [
    {
      title: "B2B and manufacturing",
      text: "Buyers, engineers and managing directors now ask AI to recommend suppliers. The shortlist goes to companies the AI knows and can say something specific about.",
      example:
        "“Who in the Czech Republic makes custom steel structures and is EN 1090 certified?”",
    },
    {
      title: "E-shops",
      text: "Customers ask AI “what is the best…” and “where to buy…”. You want to be in the answer before they open a price comparison site.",
      example: "“Recommend road running shoes under CZK 3,000.”",
    },
    {
      title: "Local services and clinics",
      text: "People look for recommendations in their city. AI draws on reviews, directories and industry websites, and your details there must be correct and consistent.",
      example: "“Where can I get physiotherapy in Ostrava as a runner?”",
    },
  ],

  services: [
    {
      title: "AI visibility audit",
      text: "We pick 50–100 questions your customers really ask and put them to ChatGPT, Perplexity, Gemini and Google repeatedly. You will see how often AI mentions you, whom it recommends instead and which sources it draws on.",
      output:
        "Deliverable: a report with your share of mentions against competitors and a list of priorities.",
    },
    {
      title: "Content that gets cited",
      text: "We rework your key pages so AI can easily take an answer from them: clear statements, specific numbers, named sources, comparisons and answers to real questions.",
      output:
        "Deliverable: updated pages and an editorial plan for new topics.",
    },
    {
      title: "Technical groundwork",
      text: "We check that AI search crawlers (OAI-SearchBot, PerplexityBot and others) can reach your site, that the content is readable without JavaScript, properly indexed and marked up with structured data.",
      output:
        "Deliverable: a technical checklist and a brief for developers, or turnkey fixes.",
    },
    {
      title: "Mentions beyond your website",
      text: "AI trusts what others say about you. We help you get into industry media, comparisons and directories, align your details on Firmy.cz, Zboží.cz and LinkedIn, and work with reviews.",
      output:
        "Deliverable: a digital PR plan and a monthly overview of new mentions.",
    },
    {
      title: "Measurement and reporting",
      text: "Every month you get a clear report: share of mentions in AI answers, citations by tool, and the visits and orders that came from AI.",
      output: "Deliverable: a monthly report and a call about next steps.",
    },
  ],

  antiPromises: [
    "We do not promise first place in ChatGPT. AI answers change with every query; the only guarantee is honest work and measurement.",
    "We do not buy fake reviews or mentions.",
    "We do not churn out hundreds of AI-generated pages. Google treats that as spam and it hurts the brand.",
  ],

  processSteps: [
    {
      when: "Day 1",
      title: "Intro call",
      text: "Half an hour, free. We talk about what you sell, to whom, and what AI says about you today.",
    },
    {
      when: "Weeks 1–2",
      title: "Audit",
      text: "We measure the baseline in four AI tools and compare you with your competitors.",
    },
    {
      when: "Week 3",
      title: "Priority plan",
      text: "You get a ranked list of steps: what has the biggest impact and what can wait.",
    },
    {
      when: "Months 1–3",
      title: "Implementation",
      text: "We update content, fix the technical side and earn mentions. First changes usually show after 4–8 weeks.",
    },
    {
      when: "Every month",
      title: "Measurement",
      text: "We repeat the measurement on the same questions, so you can see what works. The full effect usually comes in 3–6 months.",
    },
  ],

  pricing: [
    {
      name: "GEO audit",
      price: "CZK 12,900",
      period: "one-off",
      description: "For companies that want to know where they stand.",
      features: [
        "50 questions in 4 AI tools",
        "Comparison with 3 competitors",
        "List of priorities and a one-hour consultation",
        "Done within 2 weeks",
      ],
      highlighted: false,
    },
    {
      name: "GEO ongoing",
      price: "CZK 18,900",
      period: "per month",
      description:
        "For companies that want to improve their AI visibility continuously.",
      features: [
        "Audit included",
        "Content updates: 4 pages a month",
        "Technical fixes and structured data",
        "Monthly measurement and report",
        "Minimum commitment of 3 months",
      ],
      highlighted: true,
    },
    {
      name: "GEO and digital PR",
      price: "from CZK 34,900",
      period: "per month",
      description: "For brands in competitive industries.",
      features: [
        "Everything in GEO ongoing",
        "Earning mentions in media and comparisons",
        "100 tracked questions",
        "Scope tailored to you",
      ],
      highlighted: false,
    },
  ],

  pricingNote: "Prices exclude VAT. Sample price list of a fictional agency.",

  faq: [
    {
      question: "Can you guarantee that ChatGPT will recommend us?",
      answer:
        "No, and don't trust anyone who promises that. AI answers vary from query to query, even for the same question. What we promise is measurable work: we measure how often AI mentions you at the start and show you every month how it changes.",
      sourceId: 8,
    },
    {
      question: "How soon will we see results?",
      answer:
        "First changes usually show within 4–8 weeks, the full effect typically in 3–6 months. It depends on your industry, your competitors and the state of your website today.",
    },
    {
      question: "Do we still need classic SEO?",
      answer:
        "Yes. AI search engines draw on pages that are easy to find and of good quality. GEO builds on SEO. If the basics of your site are not in order, we start there.",
      sourceId: 5,
    },
    {
      question: "How is AI visibility measured?",
      answer:
        "We put the same set of questions to several AI tools repeatedly and track how often and in what context they mention and cite you. We add visits and orders from AI tools taken from your analytics.",
    },
    {
      question: "Isn't this just a passing trend?",
      answer:
        "Visits from AI tools make up only tenths of a percent of website traffic today, and Google is still many times bigger. But it is growing fast, and people who come from AI often already know what they want. GEO is a bet on an early lead, not a replacement for your current channels.",
      sourceId: 3,
    },
    {
      question: "Do we need an llms.txt file on our website?",
      answer:
        "Adding one takes a few minutes and does no harm, so we add it. Studies so far, however, show no measurable effect on citations. Other things decide: content, mentions and the technical state of the site.",
      sourceId: 9,
    },
    {
      question: "Who answers when I fill in the form?",
      answer:
        "Our AI assistant replies right away; it knows our services and prices. The team is notified about every message at the same time. When the assistant does not know something, it asks a colleague and delivers the answer to the same conversation.",
    },
  ],
};
