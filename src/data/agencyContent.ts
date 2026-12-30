export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/Gemini_Generated_Image_c1a654408dc3f4fd_92879814.png';

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Engagements', href: '#engagements' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export interface QuickGoal {
  label: string;
  serviceValue: string;
  goalSummary: string;
}

export const HERO_QUICK_GOALS: QuickGoal[] = [
  {
    label: 'Respond to leads in minutes, not days',
    serviceValue: 'AI Agents & Automation',
    goalSummary:
      'We want to capture, qualify, and route inbound leads automatically so our sales team follows up immediately.',
  },
  {
    label: 'Eliminate repetitive manual team work',
    serviceValue: 'Intelligent Workflows & Integrations',
    goalSummary:
      'We want to connect our disconnected tools and automate repetitive operational workflows across teams.',
  },
  {
    label: 'Turn our website into a lead engine',
    serviceValue: 'Website & Web Application Development',
    goalSummary:
      'We want to redesign or build a fast, high-trust website or web application that converts qualified visitors.',
  },
  {
    label: 'Build a custom AI tool for our workflow',
    serviceValue: 'Custom AI Solutions',
    goalSummary:
      'We want a bespoke AI application or internal tool engineered specifically around our business processes.',
  },
];

export interface TrustPillar {
  title: string;
  detail: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: 'IITian & NITian Founded',
    detail: 'Led by engineers trained at India’s premier technical institutions.',
  },
  {
    title: 'Outcome Before Tooling',
    detail: 'We start with what needs to change in your business—not AI buzzwords.',
  },
  {
    title: 'Human + AI Execution',
    detail: 'Domain judgment and guardrails paired with reliable automation.',
  },
  {
    title: 'Built Around Your Stack',
    detail: 'Engineered for your exact workflows, tools, and commercial realities.',
  },
  {
    title: 'Global Delivery',
    detail: 'Partnering with companies across India, the US, the UK, and worldwide.',
  },
];

export type ServiceId =
  | 'ai-agents'
  | 'intelligent-workflows'
  | 'web-development'
  | 'digital-marketing'
  | 'custom-ai';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  transformationHeadline: string;
  beforeReality: string;
  afterReality: string;
  formValue: string;
  summary: string;
  capabilities: string[];
  businessBenefit: string;
  ctaLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-agents',
    number: '01',
    title: 'AI Agents & Automation',
    transformationHeadline:
      'Reclaim your team’s day from repetitive inquiries and manual triage.',
    beforeReality:
      'Skilled people buried in routine tickets, slow lead follow-ups, and copy-paste work.',
    afterReality:
      'Purpose-built agents resolve routine work around the clock and escalate high-value cases cleanly.',
    formValue: 'AI Agents & Automation',
    summary:
      'Intelligent AI agents engineered with clear business rules and human escalation paths—so speed never compromises accuracy.',
    capabilities: [
      'Intelligent AI agents',
      'Customer support automation',
      'Lead generation automation',
      'Business process automation',
    ],
    businessBenefit:
      'Faster response times, consistent execution, and freed capacity for strategic client work.',
    ctaLabel: 'Automate Routine Work',
  },
  {
    id: 'intelligent-workflows',
    number: '02',
    title: 'Intelligent Workflows & Integrations',
    transformationHeadline:
      'Replace disconnected spreadsheets with one synchronized operating system.',
    beforeReality:
      'CRM, billing, email, and project tools out of sync—forcing manual reconciliation every week.',
    afterReality:
      'Reliable API pipelines move verified data automatically between every system you run.',
    formValue: 'Intelligent Workflows & Integrations',
    summary:
      'System-to-system workflow architecture that removes friction between sales, delivery, and finance without ripping out tools you already rely on.',
    capabilities: [
      'Workflow automation',
      'API integrations',
      'CRM automation',
      'Cross-platform business systems',
    ],
    businessBenefit:
      'Eliminate manual re-entry errors and give leadership one clear operational picture.',
    ctaLabel: 'Unify Your Systems',
  },
  {
    id: 'web-development',
    number: '03',
    title: 'Website & Web Application Development',
    transformationHeadline:
      'Turn passive website traffic into qualified, high-trust business conversations.',
    beforeReality:
      'Outdated, generic pages that fail to communicate credibility to serious domestic or global buyers.',
    afterReality:
      'Fast, conversion-engineered websites and SaaS applications wired directly into your sales pipeline.',
    formValue: 'Website & Web Application Development',
    summary:
      'Modern digital infrastructure engineered for positioning clarity, mobile speed, technical SEO, and effortless lead capture.',
    capabilities: [
      'Business websites',
      'SaaS applications',
      'Custom web applications',
      'Conversion-focused landing pages',
    ],
    businessBenefit:
      'Earn instant commercial authority and turn first impressions into booked consultations.',
    ctaLabel: 'Upgrade Your Digital Presence',
  },
  {
    id: 'digital-marketing',
    number: '04',
    title: 'Digital Marketing & Growth Systems',
    transformationHeadline:
      'Shift from sporadic campaign bursts to a repeatable acquisition machine.',
    beforeReality:
      'Inconsistent outreach, manual content bottlenecks, and zero visibility into what drives inquiries.',
    afterReality:
      'Structured lead-nurture workflows, brand-aligned content pipelines, and disciplined attribution.',
    formValue: 'Digital Marketing & Growth Systems',
    summary:
      'Growth infrastructure that pairs automated distribution and CRM tracking with human editorial control.',
    capabilities: [
      'Marketing automation',
      'Lead generation systems',
      'Content workflows',
      'Digital growth infrastructure',
    ],
    businessBenefit:
      'Build predictable pipeline momentum that compounds month after month.',
    ctaLabel: 'Build a Growth System',
  },
  {
    id: 'custom-ai',
    number: '05',
    title: 'Custom AI Solutions',
    transformationHeadline:
      'Stop bending your business around rigid off-the-shelf software.',
    beforeReality:
      'Clumsy workarounds and generic tools that do not fit your proprietary data or industry rules.',
    afterReality:
      'Bespoke internal AI tools and data-driven software built around your exact competitive edge.',
    formValue: 'Custom AI Solutions',
    summary:
      'Custom-engineered applications tailored to specialized bottlenecks where generic SaaS tools fall short.',
    capabilities: [
      'Business-specific AI applications',
      'AI-powered internal tools',
      'Data-driven systems',
      'Customized technology solutions',
    ],
    businessBenefit:
      'Own reliable, maintainable technology aligned directly with how your business creates value.',
    ctaLabel: 'Scope a Custom Solution',
  },
];

export type ProblemGroup = 'all' | 'revenue' | 'operations';

export interface ProblemSolutionItem {
  id: string;
  group: Exclude<ProblemGroup, 'all'>;
  category: string;
  problem: string;
  operationalCost: string;
  anvidSolution: string;
  transformationShift: string;
}

export const PROBLEMS_WE_SOLVE: ProblemSolutionItem[] = [
  {
    id: 'repetitive-tasks',
    group: 'operations',
    category: 'Operations',
    problem: 'Too much time spent on repetitive tasks',
    operationalCost:
      'Skilled staff lose hours every week copying updates, formatting reports, and triaging routine requests.',
    anvidSolution:
      'Automated execution pipelines and task-specific AI agents with human review for edge cases.',
    transformationShift:
      'Your team stops acting like manual middleware and focuses on high-judgment work.',
  },
  {
    id: 'manual-leads',
    group: 'revenue',
    category: 'Sales Pipeline',
    problem: 'Manual lead management',
    operationalCost:
      'Serious prospects wait in crowded inboxes while slow follow-up quietly hands deals to faster competitors.',
    anvidSolution:
      'Automated lead capture, qualification scoring, enrichment, and instant CRM routing.',
    transformationShift:
      'Every qualified inquiry receives immediate structure, context, and assigned ownership.',
  },
  {
    id: 'inefficient-ops',
    group: 'operations',
    category: 'Workflows',
    problem: 'Inefficient business operations',
    operationalCost:
      'Approvals, handoffs, and internal updates rely on scattered chat messages and founder intervention.',
    anvidSolution:
      'Rule-driven workflow orchestration with automated triggers, checklists, and clear ownership.',
    transformationShift:
      'Predictable internal execution that runs smoothly without constant micromanagement.',
  },
  {
    id: 'high-overhead',
    group: 'operations',
    category: 'Unit Economics',
    problem: 'High operational overhead',
    operationalCost:
      'Every new client or order forces linear increases in manual coordination and administrative cost.',
    anvidSolution:
      'Intelligent automation layers that absorb high-volume routine processing before human escalation.',
    transformationShift:
      'Expand client delivery capacity while keeping operating overhead disciplined.',
  },
  {
    id: 'digital-presence',
    group: 'revenue',
    category: 'Conversion & Trust',
    problem: 'Poor digital presence',
    operationalCost:
      'Unclear messaging and slow websites make capable businesses look smaller and less trustworthy than they are.',
    anvidSolution:
      'Conversion-engineered websites and landing pages built around clear positioning and buyer outcomes.',
    transformationShift:
      'A digital storefront that earns international trust and drives qualified inbound leads.',
  },
  {
    id: 'disconnected-systems',
    group: 'operations',
    category: 'Infrastructure',
    problem: 'Disconnected software systems',
    operationalCost:
      'CRM, invoicing, support desks, and spreadsheets tell different stories, slowing critical decisions.',
    anvidSolution:
      'Custom API integrations uniting business applications around one reliable data flow.',
    transformationShift:
      'Real-time alignment across sales, operations, and leadership from one source of truth.',
  },
  {
    id: 'scaling-processes',
    group: 'revenue',
    category: 'Scale Readiness',
    problem: 'Difficulty scaling business processes',
    operationalCost:
      'Workflows that worked at an early stage break down when expanding across new regions or higher volume.',
    anvidSolution:
      'Modular software architecture and documented AI systems built for reliability under load.',
    transformationShift:
      'Repeatable operating infrastructure ready for Indian, US, UK, and global growth.',
  },
];

export interface WorkflowNode {
  stage: string;
  label: string;
  detail: string;
  accent?: boolean;
}

export interface SolutionUseCase {
  id: string;
  index: string;
  title: string;
  audience: string;
  beforeShift: string;
  afterShift: string;
  summary: string;
  explanation: string;
  serviceId: ServiceId;
  nodes: WorkflowNode[];
  deliverables: string[];
}

export const SOLUTIONS_USE_CASES: SolutionUseCase[] = [
  {
    id: 'lead-qualification',
    index: '01',
    title: 'Automated Lead Generation & Qualification',
    audience: 'B2B Services · SaaS · Marketing Agencies',
    beforeShift: 'Unstructured inquiries sitting unread in shared inboxes.',
    afterShift: 'Pre-qualified prospects routed into your CRM with full discovery briefs.',
    summary:
      'Capture inbound inquiries across web forms and channels, qualify intent automatically, and route high-priority prospects directly into your sales calendar.',
    explanation:
      'Instead of manually sorting every inquiry, a structured qualification workflow validates company details, categorizes budget and scope, summarizes requirements, and notifies the right account owner inside your CRM.',
    serviceId: 'ai-agents',
    nodes: [
      {
        stage: 'Input',
        label: 'Multi-Channel Inquiry',
        detail: 'Website forms, email, and landing pages',
      },
      {
        stage: 'Intelligence',
        label: 'AI Qualification Agent',
        detail: 'Extracts scope, urgency, and fit criteria',
        accent: true,
      },
      {
        stage: 'Integration',
        label: 'CRM & Calendar Sync',
        detail: 'Creates enriched deal record and routes owner',
      },
      {
        stage: 'Outcome',
        label: 'Prepared Sales Call',
        detail: 'Team enters discovery with full context',
      },
    ],
    deliverables: [
      'Structured lead intake & qualification logic',
      'Automated CRM enrichment & tagging',
      'Instant tailored acknowledgment workflows',
    ],
  },
  {
    id: 'customer-support',
    index: '02',
    title: 'AI-Powered Customer Support',
    audience: 'E-Commerce · SaaS · Educational Institutions',
    beforeShift: 'Support queues clogged with the same routine questions every day.',
    afterShift: 'Policy-grounded instant answers with seamless human escalation.',
    summary:
      'Resolve repetitive Tier-1 questions accurately from verified company documentation while escalating complex or sensitive issues to human specialists.',
    explanation:
      'Support agents stay grounded in your approved policies, order systems, and knowledge bases. When a ticket requires human judgment, the system hands off a structured summary so customers never repeat themselves.',
    serviceId: 'ai-agents',
    nodes: [
      {
        stage: 'Input',
        label: 'Customer Ticket / Chat',
        detail: 'Order status, billing, or onboarding query',
      },
      {
        stage: 'Intelligence',
        label: 'Grounded Support Agent',
        detail: 'Checks approved docs and live system APIs',
        accent: true,
      },
      {
        stage: 'Routing',
        label: 'Confidence & Policy Gate',
        detail: 'Resolves routine cases or escalates edge cases',
      },
      {
        stage: 'Outcome',
        label: 'Fast Resolution + Handoff',
        detail: 'Human specialists focus on complex cases',
      },
    ],
    deliverables: [
      'Knowledge-base retrieval & policy guardrails',
      'Helpdesk & ticketing API integration',
      'Structured human-escalation summaries',
    ],
  },
  {
    id: 'business-reporting',
    index: '03',
    title: 'Automated Business Reporting',
    audience: 'Founders · SME Leadership · Operations Teams',
    beforeShift: 'Hours spent every Friday stitching CSV exports into slides.',
    afterShift: 'Clean, scheduled leadership briefs generated automatically from live systems.',
    summary:
      'Consolidate operational metrics from finance, CRM, project tools, and marketing platforms into clear scheduled leadership briefs.',
    explanation:
      'Automated connectors extract verified records on a defined schedule, check for anomalies, and deliver readable executive summaries to decision-makers without manual spreadsheet work.',
    serviceId: 'intelligent-workflows',
    nodes: [
      {
        stage: 'Sources',
        label: 'Operational Systems',
        detail: 'CRM, invoicing, support, and analytics APIs',
      },
      {
        stage: 'Pipeline',
        label: 'Automated Aggregation',
        detail: 'Standardizes records and validates consistency',
      },
      {
        stage: 'Intelligence',
        label: 'Anomaly & Trend Brief',
        detail: 'Highlights variances and operational priorities',
        accent: true,
      },
      {
        stage: 'Outcome',
        label: 'Scheduled Executive Digest',
        detail: 'Delivered weekly or daily to leadership',
      },
    ],
    deliverables: [
      'Cross-platform API connectors & data hygiene',
      'Automated weekly/monthly reporting pipelines',
      'Clear internal dashboard or digest delivery',
    ],
  },
  {
    id: 'sales-workflows',
    index: '04',
    title: 'Intelligent Sales Workflows',
    audience: 'Startups · Consultancies · B2B Teams',
    beforeShift: 'Account leads bogged down in CRM hygiene and slow proposal drafting.',
    afterShift: 'Clean pipelines, fast structured proposals, and disciplined follow-ups.',
    summary:
      'Streamline call preparation, proposal drafting, CRM hygiene, and post-call follow-ups so account teams spend more time closing business.',
    explanation:
      'Connect meeting notes, CRM stages, and document templates into a coordinated sales workflow that drafts structured follow-ups and keeps pipeline stages accurate under human approval.',
    serviceId: 'intelligent-workflows',
    nodes: [
      {
        stage: 'Trigger',
        label: 'Discovery Call Completed',
        detail: 'Call notes and client requirements logged',
      },
      {
        stage: 'Intelligence',
        label: 'Proposal & Brief Assistant',
        detail: 'Maps scope against approved service templates',
        accent: true,
      },
      {
        stage: 'Approval',
        label: 'Human Review Gate',
        detail: 'Account lead verifies pricing and commitments',
      },
      {
        stage: 'Outcome',
        label: 'CRM Update & Follow-Up',
        detail: 'Clean pipeline records and timely next steps',
      },
    ],
    deliverables: [
      'CRM workflow & pipeline stage automation',
      'Structured proposal & brief generation workflows',
      'Automated follow-up reminders & task creation',
    ],
  },
  {
    id: 'marketing-systems',
    index: '05',
    title: 'AI-Powered Marketing Systems',
    audience: 'Marketing Agencies · D2C Brands · Growth Teams',
    beforeShift: 'Inconsistent publishing schedules and manual campaign tracking.',
    afterShift: 'Repeatable content operations and segmented nurture systems.',
    summary:
      'Build repeatable content operations, campaign tracking, and lead-nurture infrastructure guided by your brand voice and editorial standards.',
    explanation:
      'Structure how research, content repurposing, multi-channel publishing, and lead attribution run across your marketing stack—always keeping brand review firmly in human hands.',
    serviceId: 'digital-marketing',
    nodes: [
      {
        stage: 'Strategy',
        label: 'Brand & Audience Brief',
        detail: 'Approved messaging guidelines and campaign goals',
      },
      {
        stage: 'Workflow',
        label: 'Content & Asset Pipeline',
        detail: 'Structured drafting and multi-format adaptation',
        accent: true,
      },
      {
        stage: 'Distribution',
        label: 'Nurture & Channel Sync',
        detail: 'Email sequences, CRM segments, and scheduling',
      },
      {
        stage: 'Feedback',
        label: 'Attribution & Iteration',
        detail: 'Clear visibility into inquiries by channel',
      },
    ],
    deliverables: [
      'Brand-aligned content & editorial automation',
      'Segmented email & lead-nurture sequences',
      'Unified campaign tracking & analytics setup',
    ],
  },
  {
    id: 'digital-infrastructure',
    index: '06',
    title: 'Business Website & Digital Infrastructure',
    audience: 'SMEs · Startups · Global Service Providers',
    beforeShift: 'Static websites disconnected from lead qualification and operations.',
    afterShift: 'Conversion-focused web platforms connected directly to your workflows.',
    summary:
      'Engineer conversion-focused websites, client portals, and custom web applications designed to connect cleanly with your backend workflows.',
    explanation:
      'Your website should operate as an active business system, not a static brochure. We design responsive interfaces backed by clean code, SEO architecture, and direct integration into your lead and operations tools.',
    serviceId: 'web-development',
    nodes: [
      {
        stage: 'Architecture',
        label: 'UX & Conversion Design',
        detail: 'Clear positioning, speed, and accessibility',
      },
      {
        stage: 'Engineering',
        label: 'Custom Web Application',
        detail: 'Modern TypeScript frontend and clean API layer',
        accent: true,
      },
      {
        stage: 'Integration',
        label: 'Connected Business Stack',
        detail: 'Hooks into CRM, analytics, and automation',
      },
      {
        stage: 'Outcome',
        label: 'Scalable Digital Presence',
        detail: 'Built to earn international client confidence',
      },
    ],
    deliverables: [
      'Custom responsive website or SaaS web app',
      'Technical SEO & performance foundations',
      'Backend-ready lead capture & portal integrations',
    ],
  },
];

export interface WhyAnvidPillar {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ANVID: WhyAnvidPillar[] = [
  {
    number: '01',
    title: 'IITian & NITian-Led Expertise',
    description:
      'Our engineering foundation combines rigorous computer science training from IITs and NITs with practical software delivery discipline.',
  },
  {
    number: '02',
    title: 'Human-Centric AI Implementation',
    description:
      'We design systems where artificial intelligence handles speed and scale while qualified humans remain in control of critical decisions.',
  },
  {
    number: '03',
    title: 'Customized, Never One-Size-Fits-All',
    description:
      'Every architecture is scoped around your specific processes, tools, and compliance needs—not forced into rigid pre-built templates.',
  },
  {
    number: '04',
    title: 'Transformation-First Thinking',
    description:
      'We measure every technical decision against what visibly improves in your daily operations, not how trendy the tooling sounds.',
  },
  {
    number: '05',
    title: 'Scalable, Maintainable Technology',
    description:
      'Clean codebases, documented workflows, and modular integrations ensure your systems remain reliable as your organization grows.',
  },
  {
    number: '06',
    title: 'Transparent Collaboration',
    description:
      'Clear project scoping, realistic timelines, honest technical trade-offs, and regular milestone visibility across time zones.',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  clientShift: string;
  details: string[];
}

export const HOW_WE_WORK_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Pinpoint the exact operational bottlenecks costing you time or revenue.',
    clientShift: 'You gain a clear map of where automation pays off first.',
    details: [
      'Audit existing workflows, software stack, and friction points',
      'Define concrete business outcomes and guardrails',
      'Prioritize highest-leverage operational changes',
    ],
  },
  {
    step: '02',
    title: 'Strategize',
    summary: 'Architect the right system before a single line of production code is written.',
    clientShift: 'You approve a transparent blueprint, timeline, and scope.',
    details: [
      'Select the right mix of AI agents, APIs, and custom software',
      'Establish human-in-the-loop checkpoints and data hygiene',
      'Align on milestones and integration architecture',
    ],
  },
  {
    step: '03',
    title: 'Build',
    summary: 'Engineer, connect, and test the complete system against real scenarios.',
    clientShift: 'Your team sees working software integrated into daily tools.',
    details: [
      'Develop custom web applications, agents, and pipelines',
      'Connect cleanly with your CRM, email, and internal databases',
      'Validate edge cases with real operating workflows',
    ],
  },
  {
    step: '04',
    title: 'Optimize',
    summary: 'Roll out smoothly, refine edge cases, and equip your team to scale.',
    clientShift: 'The new workflow becomes your reliable everyday standard.',
    details: [
      'Monitor operational reliability and output accuracy post-launch',
      'Deliver clear documentation and team onboarding',
      'Expand workflows as your business volume grows',
    ],
  },
];

export interface DemoProject {
  id: string;
  classification: string;
  title: string;
  sector: string;
  transformationFocus: string;
  overview: string;
  businessProblem: string;
  solutionImplemented: string;
  technologies: string[];
  resultsStatus: string;
}

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'demo-lead-engine',
    classification: 'Demonstration Concept',
    title: 'Automated B2B Lead Qualification & CRM Routing Engine',
    sector: 'B2B Services & SaaS Operations',
    transformationFocus: 'From slow manual inbox triage → To structured instant routing',
    overview:
      'Reference implementation demonstrating how multi-channel inquiries can be captured, structured, qualified, and routed to sales representatives without manual triage.',
    businessProblem:
      'Growing service companies frequently receive unstructured inquiries across website forms and email, causing delayed responses and inconsistent CRM tracking.',
    solutionImplemented:
      'Built an intake pipeline with schema-validated capture, automated intent and scope categorization, CRM deal creation, and instant internal brief summaries for account leads.',
    technologies: ['TypeScript', 'REST / Webhook APIs', 'AI Classification Agent', 'CRM Automation'],
    resultsStatus:
      'Demonstration blueprint. Verified production metrics will be published here as client deployments are completed and approved for disclosure.',
  },
  {
    id: 'demo-support-triage',
    classification: 'Demonstration Concept',
    title: 'Knowledge-Grounded Customer Support & Escalation Assistant',
    sector: 'E-Commerce & Educational Platforms',
    transformationFocus: 'From repetitive ticket queues → To grounded Tier-1 resolution',
    overview:
      'Reference architecture illustrating policy-compliant support automation that answers repetitive customer queries while handing complex cases cleanly to human agents.',
    businessProblem:
      'Support teams spend a large share of daily capacity answering recurring status, policy, and onboarding questions, creating queues for high-priority requests.',
    solutionImplemented:
      'Engineered a document-grounded retrieval workflow paired with strict confidence thresholds, helpdesk ticket synchronization, and structured handoff briefs for human specialists.',
    technologies: ['React', 'Retrieval Pipeline', 'Helpdesk API Integration', 'Human Escalation Gate'],
    resultsStatus:
      'Demonstration blueprint. Verified response-time and resolution outcomes will replace this slot once client case studies are published.',
  },
  {
    id: 'demo-executive-reporting',
    classification: 'Demonstration Concept',
    title: 'Cross-Platform Operations Hub & Automated Reporting System',
    sector: 'SME Leadership & Marketing Agencies',
    transformationFocus: 'From weekly spreadsheet stitching → To live operational clarity',
    overview:
      'Reference web application and workflow pipeline designed to unify disconnected sales, project delivery, and billing data into reliable executive reporting.',
    businessProblem:
      'Leadership teams relying on separate tools for CRM, task management, and invoicing face hours of manual reconciliation each week and delayed operational visibility.',
    solutionImplemented:
      'Designed scheduled API synchronization jobs, structured validation checks, and a clean web reporting interface delivering concise weekly operational briefs.',
    technologies: ['React + TypeScript', 'Node.js / Express', 'Scheduled API Sync', 'Automated Briefs'],
    resultsStatus:
      'Demonstration blueprint. Actual client impact figures will be added only from audited, client-approved deployments.',
  },
];

export interface TestimonialSlot {
  id: string;
  engagementTrack: string;
  targetProfile: string;
  placeholderNote: string;
}

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'slot-automation',
    engagementTrack: 'AI Agents & Workflow Automation',
    targetProfile: 'Verified Client Review · Pending Publication',
    placeholderNote:
      'Reserved for verified feedback from an operations or automation engagement. Anvid AI Agency does not publish fabricated names, ratings, or quotes.',
  },
  {
    id: 'slot-web-saas',
    engagementTrack: 'Web Application & Digital Infrastructure',
    targetProfile: 'Verified Client Review · Pending Publication',
    placeholderNote:
      'Reserved for verified feedback from a custom website or web application client once delivered and approved for public attribution.',
  },
  {
    id: 'slot-custom-ai',
    engagementTrack: 'Custom AI & Growth Systems',
    targetProfile: 'Verified Client Review · Pending Publication',
    placeholderNote:
      'Reserved for verified feedback from an Indian or international client partnership following production rollout.',
  },
];

export const SERVICE_OPTIONS: string[] = [
  'AI Agents & Automation',
  'Intelligent Workflows & Integrations',
  'Website & Web Application Development',
  'Digital Marketing & Growth Systems',
  'Custom AI Solutions',
  'Multiple Services / Technical Consultation',
];

export const BUDGET_OPTIONS: string[] = [
  'Under $2,500 (or ₹2L)',
  '$2,500 – $7,500 (or ₹2L – ₹6L)',
  '$7,500 – $15,000 (or ₹6L – ₹12L)',
  '$15,000 – $35,000 (or ₹12L – ₹30L)',
  '$35,000+ (Enterprise / Custom Program)',
  'To Be Determined After Discovery',
];

export const COMMUNICATION_METHODS: string[] = [
  'Email',
  'Video Call (Google Meet / Zoom)',
  'Phone / WhatsApp',
  'Slack / Microsoft Teams',
];
