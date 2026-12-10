// Ferry product content, from the Ferry deck, the Ferry Starter proposal and
// the Ferry by RYX AI product sheet (2026-12-10).

export const ferryFeatures = [
  {
    title: 'Sales agent',
    body: 'Sells your products and services around the clock. Greets visitors, answers questions, qualifies leads and books meetings.',
  },
  {
    title: 'Knowledge base',
    body: 'Learns from your website, PDFs, Word documents and decks. Ferry answers only from your content, and you can update it any time.',
  },
  {
    title: 'Suggested replies',
    body: 'AI-generated reply options, created live for each conversation, that visitors can tap instead of typing.',
  },
  {
    title: 'Image replies',
    body: 'Shows product photos, floor plans and brochure pages from your knowledge base whenever they help answer.',
  },
  {
    title: 'Smart triggers',
    body: 'Opens at the right moment, based on time on page, scroll depth or exit intent, so visitors hear from Ferry before they leave.',
  },
  {
    title: 'Calendar booking',
    body: 'Your calendar, inside the chat. Qualified leads pick an open slot and book without leaving the conversation.',
  },
  {
    title: 'Agent dashboard',
    body: 'Conversation logs and metrics: visitors engaged, qualified leads, meetings booked and where chats drop off.',
  },
  {
    title: 'SEO & AEO dashboard',
    body: 'SEO and AEO analytics from a site crawl and Google Search Console: a site score, keyword opportunities and content gaps.',
  },
];

export const ferrySteps = [
  {
    step: '01',
    title: 'Set up for you',
    body: 'Enter your URL once. Ferry reads your site and documents and writes its own prompt. Live in minutes.',
  },
  {
    step: '02',
    title: 'Engages',
    body: 'Opens at the right moment, by time on page, scroll or exit intent. Remembers returning visitors and picks up where they left off.',
  },
  {
    step: '03',
    title: 'Converts',
    body: 'Answers from your content, with images when they help. Captures and qualifies leads, and books meetings in your calendar.',
  },
];

export const ferryAnalytics = [
  {
    question: 'How is my agent doing?',
    title: 'Agent',
    body: 'Visitors engaged, qualified leads, meetings booked and conversion rate. Where conversations drop off, so you know what to fix.',
  },
  {
    question: 'How much traffic?',
    title: 'Traffic',
    body: 'Visitors, channels and top pages, tracked by the Ferry widget itself. No separate analytics setup.',
  },
  {
    question: 'How do I grow it?',
    title: 'SEO & AEO',
    body: 'A site score with findings, from Search Console and the same site crawl. Keyword opportunities, content gaps and AI growth tips.',
  },
];

// Ferry prices are hidden while the founders pick a currency for a global
// audience (2026-12-10). Put an amount in `price` (for example '$29') and
// every price on the site shows it again.
export const ferryPriceNote = 'Early-access pricing on request';

export type Plan = {
  name: string;
  price: string;
  priceNote: string;
  status: 'early-access' | 'coming-soon';
  summary: string;
  features: string[];
};

export const ferryPlans: Plan[] = [
  {
    name: 'Ferry Starter',
    price: '',
    priceNote: 'per month, starting from',
    status: 'early-access',
    summary: 'One website agent with everything you need to turn visitors into booked meetings.',
    features: [
      '1 website sales agent',
      'Knowledge base from your site, PDFs, Word files and decks',
      'Suggested and image-based replies',
      'Calendar booking inside the chat',
      'Agent and marketing dashboards',
      'Kickoff training and support',
    ],
  },
  {
    name: 'Ferry Premium',
    price: '',
    priceNote: 'per month',
    status: 'coming-soon',
    summary: 'Everything in Starter, plus deeper engagement and growth tools.',
    features: [
      'Everything in Starter',
      'Visitor memory for returning visitors',
      'Every engagement trigger',
      'Growth recommendations and conversion insights',
      'No RYX AI branding',
    ],
  },
];

export const ferryFaq = [
  {
    q: 'How long does it take to go live?',
    a: 'Most agents are live in minutes. You enter your website URL, Ferry builds its knowledge base, and you add one script tag or the WordPress plugin.',
  },
  {
    q: 'Will it make things up?',
    a: 'Ferry answers strictly from the content you give it: your website pages and uploaded PDFs. You can update that knowledge base from the dashboard at any time.',
  },
  {
    q: 'Will it work on my website?',
    a: 'Yes. Ferry works on any website, including Shopify stores and WordPress sites. It sells products as well as services: it can show a product and take the visitor to the cart, or book a time in your calendar.',
  },
  {
    q: 'Do I need a developer?',
    a: 'No. Setup is one script tag, or the WordPress plugin. RYX gives you kickoff training and support.',
  },
  {
    q: 'How does early access work?',
    a: "Tell us about your business and website. We'll set you up, confirm your plan and price, and walk you through onboarding.",
  },
];
