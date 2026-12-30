export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/Gemini_Generated_Image_c1a654408dc3f4fd_92879814.png';

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Impact', href: '#impact' },
  { label: 'Process', href: '#how-we-work' },
  { label: 'About', href: '#about' },
];

export interface TrustPillar {
  title: string;
  detail: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: 'IIT & NIT Founded',
    detail: 'Built by engineers from India’s top technical institutes.',
  },
  {
    title: 'All-in-One Digital Team',
    detail: 'Websites, apps, AI, social media, and automation under one roof.',
  },
  {
    title: 'Made for Real Growth',
    detail: 'Focused on getting you more leads, better trust, and saved hours.',
  },
  {
    title: 'India & Global Clients',
    detail: 'Working smoothly with businesses in India, the US, UK, and worldwide.',
  },
];

export type ServiceId =
  | 'website-development'
  | 'app-development'
  | 'ai-integration'
  | 'social-media-marketing'
  | 'business-automation';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortBenefit: string;
  whatYouGet: string;
  formValue: string;
  deliverables: string[];
  ctaLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortBenefit: 'A modern website that builds instant trust and brings inquiries.',
    whatYouGet:
      'A fast, mobile-ready business website or online store that clearly explains what you do and makes it effortless for visitors to contact or buy from you.',
    formValue: 'Website Development',
    deliverables: [
      'Business & company websites',
      'High-converting landing pages',
      'E-commerce & online stores',
      'SEO-ready, mobile-first design',
    ],
    ctaLabel: 'Build My Website',
  },
  {
    id: 'app-development',
    number: '02',
    title: 'App Development',
    shortBenefit: 'Custom mobile and web apps built around your users.',
    whatYouGet:
      'A clean, reliable mobile app (iOS & Android) or web application that gives your customers a smooth experience or simplifies how your team works every day.',
    formValue: 'App Development',
    deliverables: [
      'iOS & Android mobile apps',
      'Custom web apps & SaaS products',
      'Customer portals & booking apps',
      'Clean UI built to scale smoothly',
    ],
    ctaLabel: 'Discuss My App',
  },
  {
    id: 'ai-integration',
    number: '03',
    title: 'AI Integration',
    shortBenefit: 'Add practical AI features directly into your website, app, or tools.',
    whatYouGet:
      'Smart AI chatbots, customer assistants, and intelligent tools trained on your business info—answering questions accurately and helping your team move faster.',
    formValue: 'AI Integration',
    deliverables: [
      '24/7 website & WhatsApp AI assistants',
      'AI features inside your app or SaaS',
      'Smart search over company documents',
      'Safe human handoff for complex cases',
    ],
    ctaLabel: 'Add AI to My Business',
  },
  {
    id: 'social-media-marketing',
    number: '04',
    title: 'Social Media Marketing',
    shortBenefit: 'Turn consistent content and ads into real business leads.',
    whatYouGet:
      'A clear content plan, eye-catching posts and reels, and targeted ad campaigns that keep your brand visible and bring qualified customers to your inbox.',
    formValue: 'Social Media Marketing',
    deliverables: [
      'Instagram, LinkedIn & social management',
      'Content calendars, creatives & reels',
      'Paid lead-generation ad campaigns',
      'Clear monthly growth & lead tracking',
    ],
    ctaLabel: 'Grow My Social Media',
  },
  {
    id: 'business-automation',
    number: '05',
    title: 'Business Automation',
    shortBenefit: 'Stop wasting hours on repetitive manual follow-ups and admin.',
    whatYouGet:
      'Connected tools that automatically capture leads, send instant replies, update your CRM or spreadsheets, and handle routine daily tasks without manual effort.',
    formValue: 'Business Automation',
    deliverables: [
      'Instant lead capture & follow-up flows',
      'CRM, WhatsApp & email integrations',
      'Automated invoicing & weekly reports',
      'Custom workflow & API connections',
    ],
    ctaLabel: 'Automate My Workflow',
  },
];

export interface TransformationRow {
  id: string;
  area: string;
  before: string;
  after: string;
  howWeHelp: string;
}

export const KEY_TRANSFORMATIONS: TransformationRow[] = [
  {
    id: 'digital-first-impression',
    area: 'Website & App',
    before: 'An outdated website—or no app—making your business look smaller than it is.',
    after: 'A fast, modern website or app that wins buyer trust within seconds.',
    howWeHelp: 'Website Development & App Development',
  },
  {
    id: 'consistent-leads',
    area: 'Visibility & Leads',
    before: 'Posting randomly on social media and hoping referrals bring enough work.',
    after: 'Consistent brand content and targeted campaigns bringing steady inquiries.',
    howWeHelp: 'Social Media Marketing',
  },
  {
    id: 'fast-response',
    area: 'Speed & Support',
    before: 'Leads wait hours for replies while your team repeats the same answers daily.',
    after: 'AI assistants reply immediately and route ready buyers straight to you.',
    howWeHelp: 'AI Integration & Business Automation',
  },
  {
    id: 'one-partner',
    area: 'Simplicity',
    before: 'Wasting time managing separate agencies for website, marketing, and tech.',
    after: 'One reliable IIT & NIT-led team connecting your site, app, marketing, and automation.',
    howWeHelp: 'All Services Under One Roof',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const SIMPLE_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Free Discovery Call',
    description:
      'Tell us what you need—a website, app, AI feature, marketing, or automation. No technical jargon.',
  },
  {
    step: '02',
    title: 'Clear Plan & Private Quote',
    description:
      'We share a simple roadmap, timeline, and custom quote tailored to your exact business goals.',
  },
  {
    step: '03',
    title: 'Build & Review',
    description:
      'Our team designs, develops, and connects everything with regular updates so you see progress clearly.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    description:
      'We launch smoothly, train your team, and stay available to help you grow and optimize.',
  },
];

export interface EngagementOption {
  id: string;
  name: string;
  bestFor: string;
  examples: string;
  featured?: boolean;
  ctaLabel: string;
  serviceValue: string;
}

export const ENGAGEMENT_OPTIONS: EngagementOption[] = [
  {
    id: 'single-service',
    name: 'Single Project',
    bestFor: 'Businesses starting with one clear goal',
    examples:
      'A new business website, a mobile/web app, an AI chatbot, or one key workflow automation.',
    ctaLabel: 'Start One Project',
    serviceValue: 'Website Development',
  },
  {
    id: 'complete-upgrade',
    name: 'Full Digital Growth Setup',
    bestFor: 'Businesses upgrading multiple areas together',
    examples:
      'Website or app + AI integration + automated lead follow-ups + social media launch.',
    featured: true,
    ctaLabel: 'Plan a Full Upgrade',
    serviceValue: 'Multiple Services (Full Growth Package)',
  },
  {
    id: 'monthly-partner',
    name: 'Monthly Marketing & Tech Partner',
    bestFor: 'Ongoing social media growth and automation support',
    examples:
      'Monthly social media content, ad campaigns, website updates, and continuous automation.',
    ctaLabel: 'Explore Monthly Support',
    serviceValue: 'Social Media Marketing',
  },
];

export interface SimpleFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SIMPLE_FAQS: SimpleFaqItem[] = [
  {
    id: 'one-service',
    question: 'Can I hire Anvid for just one service—like only a website or only social media?',
    answer:
      'Yes. Many clients start with just a website, an app, or social media marketing, and add AI integration or automation later once they see results.',
  },
  {
    id: 'pricing',
    question: 'How does pricing work?',
    answer:
      'Every project is quoted privately after a free discovery call based on what you actually need. That way you never pay for bloated packages or unnecessary features.',
  },
  {
    id: 'timeline',
    question: 'How long does it take to launch a website, app, or automation?',
    answer:
      'Business websites and focused automations typically launch within 2 to 4 weeks. Custom mobile/web apps and larger multi-service setups follow clear weekly milestones.',
  },
  {
    id: 'existing-site',
    question: 'Can you add AI or automation to our existing website and tools?',
    answer:
      'Yes. You do not need to rebuild everything from scratch. We integrate AI assistants, WhatsApp/email automation, and CRM workflows right into the tools you already use.',
  },
  {
    id: 'location',
    question: 'Do you work with businesses outside India?',
    answer:
      'Yes. Our IIT & NIT-founded team works with businesses across India as well as clients in the US, UK, and international markets with clear remote communication.',
  },
];

export const SERVICE_OPTIONS: string[] = [
  'Website Development',
  'App Development',
  'AI Integration',
  'Social Media Marketing',
  'Business Automation',
  'Multiple Services (Full Growth Package)',
];

export const BUDGET_OPTIONS: string[] = [
  'Under $2,000 (or ₹1.5L)',
  '$2,000 – $5,000 (or ₹1.5L – ₹4L)',
  '$5,000 – $15,000 (or ₹4L – ₹12L)',
  '$15,000+ (Custom / Enterprise)',
  'Not Sure Yet — Let’s Discuss',
];

export const COMMUNICATION_METHODS: string[] = [
  'WhatsApp / Phone Call',
  'Video Call (Google Meet / Zoom)',
  'Email',
];
