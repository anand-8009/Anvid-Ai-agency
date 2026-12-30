export interface EngagementModel {
  id: string;
  number: string;
  name: string;
  tagline: string;
  cadence: string;
  featured?: boolean;
  idealFor: string;
  transformationOutcome: string;
  included: string[];
  pricingNote: string;
  ctaLabel: string;
  serviceValue: string;
  goalSummary: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'focused-sprint',
    number: '01',
    name: 'Focused Automation Sprint',
    tagline: 'Eliminate one high-friction bottleneck rapidly',
    cadence: 'Typical Delivery · 2 to 4 Weeks',
    idealFor:
      'Teams that want to prove measurable operational value fast on a single high-impact workflow before expanding.',
    transformationOutcome:
      'One repetitive manual process—such as lead qualification, Tier-1 support triage, or weekly reporting—shifted to reliable automation.',
    included: [
      'Workflow audit & technical architecture blueprint',
      'Custom AI agent or cross-platform API automation build',
      'Human-in-the-loop guardrails & edge-case testing',
      'Documentation, deployment, and team handover training',
    ],
    pricingNote: 'Fixed scope · Private quote after discovery',
    ctaLabel: 'Scope an Automation Sprint',
    serviceValue: 'AI Agents & Automation',
    goalSummary:
      'Interested in a Focused Automation Sprint (2–4 weeks) to eliminate one specific operational bottleneck and review a private scope quote.',
  },
  {
    id: 'custom-build',
    number: '02',
    name: 'Custom Build & Integration Program',
    tagline: 'End-to-end platform, multi-agent, or full-stack shift',
    cadence: 'Phased Milestones · 4 to 10 Weeks',
    featured: true,
    idealFor:
      'Growing SMEs, SaaS companies, and agencies building a custom web application, client portal, or multi-system AI operations backbone.',
    transformationOutcome:
      'Your website, internal tools, CRM, and AI automation unified into one maintainable, conversion-ready operating system.',
    included: [
      'Deep operational discovery & complete system specification',
      'Custom React/TypeScript web app, SaaS, or multi-workflow engine',
      'Full CRM, helpdesk, billing, and third-party API integrations',
      'Weekly engineering demos, QA validation & post-launch support',
    ],
    pricingNote: 'Milestone-based · Private quote after discovery',
    ctaLabel: 'Scope a Custom Build',
    serviceValue: 'Website & Web Application Development',
    goalSummary:
      'Interested in a Custom Build & Integration Program (4–10 weeks) to engineer a custom web platform or connected multi-workflow system.',
  },
  {
    id: 'embedded-partner',
    number: '03',
    name: 'Embedded AI & Engineering Partner',
    tagline: 'Continuous automation and technical scaling alongside your team',
    cadence: 'Ongoing Monthly Partnership',
    idealFor:
      'Founders and leadership teams across India, the US, and the UK who want dedicated IIT/NIT-led engineering capacity without full-time hiring overhead.',
    transformationOutcome:
      'A steadily compounding roadmap of new automations, system upgrades, and digital growth infrastructure every single month.',
    included: [
      'Dedicated senior engineering & AI architecture bandwidth',
      'Ongoing workflow expansion, monitoring & accuracy tuning',
      'Priority integrations as your software stack evolves',
      'Direct leadership syncs & transparent sprint reporting',
    ],
    pricingNote: 'Tailored retainer · Discussed privately on call',
    ctaLabel: 'Discuss an Ongoing Partnership',
    serviceValue: 'Multiple Services / Technical Consultation',
    goalSummary:
      'Interested in an Embedded AI & Engineering Partnership for ongoing workflow automation, system maintenance, and technical scaling.',
  },
];

export interface LeadershipProfile {
  id: string;
  monogram: string;
  credential: string;
  roleTitle: string;
  editableNameSlot: string;
  focusSummary: string;
  responsibilities: string[];
}

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: 'founder-ai-architecture',
    monogram: 'IIT',
    credential: 'IIT Alumnus · Co-Founder',
    roleTitle: 'AI Systems & Architecture Lead',
    editableNameSlot: 'Founder Name · Editable Leadership Slot',
    focusSummary:
      'Leads technical discovery, AI agent architecture, retrieval accuracy, and human-in-the-loop safety guardrails across client systems.',
    responsibilities: [
      'Operational feasibility & ROI architecture',
      'AI agent reliability, evaluation & escalation design',
      'Data privacy & model integration standards',
    ],
  },
  {
    id: 'founder-fullstack-systems',
    monogram: 'NIT',
    credential: 'NIT Alumnus · Co-Founder',
    roleTitle: 'Full-Stack & Workflow Engineering Lead',
    editableNameSlot: 'Founder Name · Editable Leadership Slot',
    focusSummary:
      'Directs custom web application engineering, SaaS builds, API integrations, and production reliability for domestic and global clients.',
    responsibilities: [
      'Web applications, SaaS & conversion architecture',
      'CRM, billing & cross-platform API middleware',
      'Code quality, maintainability & launch execution',
    ],
  },
  {
    id: 'core-engineering-pod',
    monogram: 'CORE',
    credential: 'IIT & NIT Engineering Collective',
    roleTitle: 'Solutions Delivery & Growth Engineering',
    editableNameSlot: 'Core Team · Editable Bios & Links Ready',
    focusSummary:
      'Specialists working directly with client stakeholders—no handoffs to junior sales scripts or opaque outsourcing layers.',
    responsibilities: [
      'Direct engineer-to-founder communication',
      'India (IST), UK (GMT/BST) & US (ET/PT) overlap',
      'Documentation, onboarding & post-launch tuning',
    ],
  },
];

export interface BuyerFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUYER_FAQS: BuyerFaqItem[] = [
  {
    id: 'private-pricing',
    question: 'Why do you keep pricing private until after a consultation?',
    answer:
      'No two businesses share the exact same software stack, data cleanliness, or workflow complexity. Publishing arbitrary flat prices either forces you to overpay for bloated bundles you do not need or leads to fragile cut-rate templates. During a free discovery call, we scope your exact operational shift and send a transparent, fixed or milestone-based private proposal.',
  },
  {
    id: 'ai-reliability',
    question:
      'How do you prevent AI agents from making embarrassing mistakes with customers or data?',
    answer:
      'We never deploy unsupervised black-box prompts. Every agent and workflow we build operates on grounded company documentation, deterministic validation rules, confidence thresholds, and explicit human-in-the-loop escalation gates—so edge cases always route cleanly to your team.',
  },
  {
    id: 'existing-tools',
    question:
      'Will we have to replace our current CRM, website, or internal software?',
    answer:
      'Almost never. We engineer API integrations and intelligent workflow layers around the tools your team already uses—such as your existing CRM, email, helpdesk, spreadsheets, or billing platform—so adoption is smooth and disruption stays minimal.',
  },
  {
    id: 'timelines',
    question: 'How quickly can we see a working system in production?',
    answer:
      'Focused single-workflow sprints typically move from discovery to live deployment in 2 to 4 weeks. Larger custom web applications, SaaS builds, or multi-system operational integrations run in structured 4-to-10-week milestone phases with weekly working demos.',
  },
  {
    id: 'security-nda',
    question: 'How do you handle business confidentiality and data security?',
    answer:
      'We are happy to sign a mutual NDA before reviewing proprietary workflows or internal records. Systems are architected with least-privilege API credentials, isolated environments, and zero training of third-party public models on your private client data.',
  },
  {
    id: 'ip-ownership',
    question: 'Who owns the code and workflows once the project is delivered?',
    answer:
      'You do. Upon completion under our Statement of Work, custom codebases, application interfaces, and documented workflow configurations engineered specifically for your engagement belong to your business—with zero artificial vendor lock-in.',
  },
  {
    id: 'global-collaboration',
    question:
      'We are based in the US or UK—how does collaboration work across time zones?',
    answer:
      'Anvid AI Agency serves clients across India, the United States, the United Kingdom, and international markets. We schedule overlapping live review windows in your time zone, pair them with clear asynchronous milestone updates, and give you direct access to the engineers building your system.',
  },
];
