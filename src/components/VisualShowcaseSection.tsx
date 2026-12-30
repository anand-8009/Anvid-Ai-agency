import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Database,
  Globe,
  MessageSquare,
  Play,
  RotateCcw,
  Send,
  Smartphone,
  Sparkles,
  UserCheck,
  Zap,
} from 'lucide-react';
import { BRAND_VISUALS } from '../data/brandVisuals';
import { Reveal } from './Reveal';

interface VisualShowcaseSectionProps {
  onSelectService: (serviceFormValue: string, goalSummary?: string) => void;
}

type ShowcaseTabId =
  | 'web-app'
  | 'mobile-app'
  | 'ai-assistant'
  | 'automation-flow';

interface ShowcaseTabMeta {
  id: ShowcaseTabId;
  step: string;
  label: string;
  shortLabel: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  serviceValue: string;
  goalSummary: string;
  ctaLabel: string;
  theme: 'light' | 'dark';
}

const SHOWCASE_TABS: ShowcaseTabMeta[] = [
  {
    id: 'web-app',
    step: '01',
    label: 'Website & Dashboard',
    shortLabel: 'Websites',
    category: 'Website Development',
    title: 'Fast Websites & Clear Business Dashboards',
    description:
      'Clean, conversion-focused websites and web portals that make your business look established and turn visitors into inquiries.',
    highlights: [
      'Mobile-first layouts designed for quick clarity and buyer trust',
      'Built-in lead forms, booking calendars, or client portals',
      'Fast page loads and SEO-ready structure from day one',
    ],
    serviceValue: 'Website Development',
    goalSummary:
      'Interested in a modern business website or custom web dashboard similar to the showcase preview.',
    ctaLabel: 'Build My Website',
    theme: 'light',
  },
  {
    id: 'mobile-app',
    step: '02',
    label: 'Mobile Customer App',
    shortLabel: 'Mobile Apps',
    category: 'App Development',
    title: 'Smooth iOS & Android Apps Built for Everyday Use',
    description:
      'Intuitive mobile apps for booking, order tracking, customer loyalty, or internal operations—tailored around how your customers actually use their phones.',
    highlights: [
      'Clean screens for bookings, payments, and live status updates',
      'Push notifications and built-in customer chat support',
      'Connected directly to your website, inventory, or admin panel',
    ],
    serviceValue: 'App Development',
    goalSummary:
      'Interested in building an iOS & Android mobile app similar to the showcase preview.',
    ctaLabel: 'Plan My Mobile App',
    theme: 'dark',
  },
  {
    id: 'ai-assistant',
    step: '03',
    label: 'Live AI Assistant',
    shortLabel: 'AI Demo',
    category: 'AI Integration',
    title: '24/7 AI Assistants Trained on Your Business',
    description:
      'Click any sample question on the left to see how a custom website or WhatsApp AI assistant answers clearly and hands qualified leads straight to your team.',
    highlights: [
      'Answers pricing, service, and order questions accurately in seconds',
      'Trained only on your approved company information and FAQs',
      'Captures lead details and notifies a human when needed',
    ],
    serviceValue: 'AI Integration',
    goalSummary:
      'Interested in adding a 24/7 AI customer assistant to our website or WhatsApp.',
    ctaLabel: 'Add AI to My Business',
    theme: 'light',
  },
  {
    id: 'automation-flow',
    step: '04',
    label: 'Live Automation Flow',
    shortLabel: 'Automation',
    category: 'Social Media & Business Automation',
    title: 'Automatic Follow-Ups From First Click to Closed Lead',
    description:
      'Press play to watch how we connect your social media ads, website forms, WhatsApp, and CRM so no customer inquiry ever slips through the cracks.',
    highlights: [
      'Captures leads instantly from Instagram, Facebook, or your website',
      'Sends a personalized WhatsApp and email reply automatically',
      'Updates your CRM or spreadsheet and alerts your team right away',
    ],
    serviceValue: 'Business Automation',
    goalSummary:
      'Interested in setting up automated lead capture, WhatsApp replies, and CRM follow-ups.',
    ctaLabel: 'Automate My Workflow',
    theme: 'dark',
  },
];

interface AiPromptScenario {
  id: string;
  userPrompt: string;
  channel: string;
  aiReply: string;
  handoffTag: string;
  handoffDetail: string;
}

const AI_SCENARIOS: AiPromptScenario[] = [
  {
    id: 'services',
    userPrompt: 'What services do you offer for a growing business?',
    channel: 'Website Chat Preview',
    aiReply:
      'We help businesses with Website Development, Mobile & Web Apps, AI Integration, Social Media Marketing, and Business Automation. Would you like to start with one service or connect a few together?',
    handoffTag: 'Lead Qualified · Discovery Ready',
    handoffDetail: 'Suggested next step: Share 15-min consultation link',
  },
  {
    id: 'website-bot',
    userPrompt: 'I need a new website plus a WhatsApp bot for customer inquiries.',
    channel: 'WhatsApp AI Preview',
    aiReply:
      'Great fit—we build fast business websites connected directly to a 24/7 WhatsApp AI assistant that answers common questions and saves every new lead to your sheet or CRM. Shall I book a free consultation with our team?',
    handoffTag: 'High-Intent Bundle · Website + AI',
    handoffDetail: 'Auto-logged to CRM with summary for founder review',
  },
  {
    id: 'order-check',
    userPrompt: 'Can you check the status of my order #87392?',
    channel: 'Customer Support Preview',
    aiReply:
      'Order #87392 is packed and scheduled for delivery tomorrow between 10:00 AM and 2:00 PM. I can send live courier updates to your WhatsApp or connect you with our support desk if you need to change the address.',
    handoffTag: 'Instant Resolution · Zero Wait',
    handoffDetail: 'Resolved automatically via connected order lookup API',
  },
];

interface WorkflowNode {
  id: string;
  step: string;
  title: string;
  channel: string;
  detail: string;
  icon: typeof MessageSquare;
}

const AUTOMATION_NODES: WorkflowNode[] = [
  {
    id: 'lead-capture',
    step: '01',
    title: 'New Inquiry Captured',
    channel: 'Instagram Ad / Website Form',
    detail: 'Visitor submits contact details requesting a quote.',
    icon: Send,
  },
  {
    id: 'instant-reply',
    step: '02',
    title: 'Instant WhatsApp & Email Reply',
    channel: 'Under 5 Seconds',
    detail: 'Personalized welcome message + booking link sent automatically.',
    icon: MessageSquare,
  },
  {
    id: 'crm-sync',
    step: '03',
    title: 'CRM & Sheet Updated',
    channel: 'Zero Manual Copy-Paste',
    detail: 'Lead contact, service interest, and source logged cleanly.',
    icon: Database,
  },
  {
    id: 'team-alert',
    step: '04',
    title: 'Team Alert & Follow-Up',
    channel: 'Human Handoff Ready',
    detail: 'Sales team notified and 48-hour gentle reminder scheduled.',
    icon: UserCheck,
  },
];

const TAB_ICONS: Record<ShowcaseTabId, typeof Globe> = {
  'web-app': Globe,
  'mobile-app': Smartphone,
  'ai-assistant': Bot,
  'automation-flow': Zap,
};

export function VisualShowcaseSection({
  onSelectService,
}: VisualShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>('web-app');
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    AI_SCENARIOS[0].id
  );
  const [completedStep, setCompletedStep] = useState<number>(0);
  const [isFlowRunning, setIsFlowRunning] = useState<boolean>(false);
  const timersRef = useRef<number[]>([]);

  const clearFlowTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runSampleFlow = useCallback(() => {
    clearFlowTimers();
    setCompletedStep(0);
    setIsFlowRunning(true);

    const stepDelays = [260, 1050, 1850, 2650];
    stepDelays.forEach((delay, idx) => {
      const timerId = window.setTimeout(() => {
        setCompletedStep(idx + 1);
        if (idx === stepDelays.length - 1) {
          setIsFlowRunning(false);
        }
      }, delay);
      timersRef.current.push(timerId);
    });
  }, [clearFlowTimers]);

  useEffect(() => {
    if (activeTab === 'automation-flow') {
      runSampleFlow();
    } else {
      clearFlowTimers();
      setIsFlowRunning(false);
    }
    return () => clearFlowTimers();
  }, [activeTab, runSampleFlow, clearFlowTimers]);

  const currentTab =
    SHOWCASE_TABS.find((t) => t.id === activeTab) ?? SHOWCASE_TABS[0];
  const isDarkStage = currentTab.theme === 'dark';
  const activeScenario =
    AI_SCENARIOS.find((s) => s.id === selectedPromptId) ?? AI_SCENARIOS[0];

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="bg-showcase-atmosphere relative overflow-hidden py-20 lg:py-28"
    >
      {/* Dynamic Ambient Section Aura that smoothly shifts per selected tab */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={`absolute -top-24 left-[8%] h-96 w-96 rounded-full blur-3xl transition-all duration-700 ease-out ${
            activeTab === 'web-app'
              ? 'bg-[#E05A2B]/12 opacity-100 translate-x-0'
              : activeTab === 'mobile-app'
                ? 'bg-[#111318]/10 opacity-100 translate-x-24'
                : activeTab === 'ai-assistant'
                  ? 'bg-[#E05A2B]/14 opacity-100 translate-x-40'
                  : 'bg-[#111318]/12 opacity-100 translate-x-12'
          }`}
        />
        <div
          className={`absolute right-[6%] bottom-10 h-96 w-96 rounded-full blur-3xl transition-all duration-700 ease-out ${
            activeTab === 'web-app'
              ? 'bg-[#111318]/6 opacity-100'
              : activeTab === 'mobile-app'
                ? 'bg-[#E05A2B]/14 opacity-100'
                : activeTab === 'ai-assistant'
                  ? 'bg-[#111318]/7 opacity-100'
                  : 'bg-[#E05A2B]/16 opacity-100'
          }`}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Interactive Showcase
              </p>
              <h2
                id="showcase-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
              >
                See Actual Screens &amp; AI Workflows in Action
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4A4E5A] sm:text-base lg:col-span-5">
              Switch through our interactive preview concepts below to see what
              a custom website, mobile app, AI assistant, or automated workflow
              looks like for your business.
            </p>
          </div>
        </Reveal>

        {/* Interactive Tab Selector Bar */}
        <Reveal delayMs={60} className="mt-10">
          <div
            role="tablist"
            aria-label="Preview showcase categories"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
          >
            {SHOWCASE_TABS.map((tab) => {
              const Icon = TAB_ICONS[tab.id];
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`showcase-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`showcase-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#111318] bg-[#111318] text-[#FFFFFF] shadow-[0_14px_30px_-14px_rgba(17,19,24,0.45)]'
                      : 'border-[#E2DFD7] bg-[#FFFFFF]/85 text-[#111318] hover:border-[#111318]/40 hover:bg-[#FFFFFF]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                      isSelected
                        ? 'bg-[#E05A2B] text-[#FFFFFF]'
                        : 'bg-[#F7F5F0] text-[#111318] group-hover:bg-[#E05A2B]/12 group-hover:text-[#E05A2B]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block font-display text-[10px] font-bold tracking-[0.12em] uppercase ${
                        isSelected ? 'text-[#E05A2B]' : 'text-[#6A6E7A]'
                      }`}
                    >
                      {tab.step}
                    </span>
                    <span className="mt-0.5 block truncate font-display text-xs font-bold sm:text-sm">
                      {tab.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main Dynamic Transition Showcase Stage */}
        <Reveal delayMs={120} className="mt-6">
          <div
            id={`showcase-panel-${currentTab.id}`}
            role="tabpanel"
            aria-labelledby={`showcase-tab-${currentTab.id}`}
            className={`relative overflow-hidden rounded-[2rem] border p-5 transition-all duration-700 ease-out sm:p-8 lg:p-10 ${
              isDarkStage
                ? 'border-[#252A36] bg-[#111318] text-[#F7F5F0] shadow-[0_32px_70px_-28px_rgba(17,19,24,0.65)]'
                : 'border-[#E2DFD7] bg-[#FFFFFF] text-[#111318] shadow-[0_28px_60px_-28px_rgba(17,19,24,0.16)]'
            }`}
          >
            {/* Dynamic Interior Radial Stage Lighting */}
            <div
              aria-hidden="true"
              className={`bg-showcase-stage-dark-glow pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
                isDarkStage ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              aria-hidden="true"
              className={`bg-showcase-stage-light-glow pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
                isDarkStage ? 'opacity-0' : 'opacity-100'
              }`}
            />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Interactive Visual Stage (7 cols) */}
              <div key={activeTab} className="showcase-panel-enter lg:col-span-7">
                {activeTab === 'web-app' && (
                  <div className="overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#F7F5F0] shadow-[0_20px_48px_-24px_rgba(17,19,24,0.22)]">
                    {/* Minimal Browser Frame Header */}
                    <div className="flex items-center justify-between border-b border-[#E2DFD7] bg-[#FBF9F5] px-4 py-2.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#D8D3C8]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#D8D3C8]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#D8D3C8]" />
                      </div>
                      <span className="rounded-md bg-[#F2EFE7] px-3 py-1 font-sans text-[11px] font-medium text-[#4A4E5A]">
                        Sample Web Application &amp; Dashboard Preview
                      </span>
                      <span className="font-display text-[10px] font-bold tracking-[0.12em] text-[#E05A2B] uppercase">
                        Desktop UI
                      </span>
                    </div>
                    <div className="overflow-hidden">
                      <img
                        src={BRAND_VISUALS.webAppPreview.src}
                        alt={BRAND_VISUALS.webAppPreview.alt}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'mobile-app' && (
                  <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#161922] shadow-[0_24px_56px_-22px_rgba(0,0,0,0.75)]">
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#1B1F2A] px-4 py-2.5">
                      <span className="font-display text-[10px] font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                        iOS &amp; Android Preview
                      </span>
                      <span className="text-[11px] font-medium text-[#B8BCC8]">
                        Booking, Live Order Tracking &amp; Customer Chat
                      </span>
                    </div>
                    <div className="overflow-hidden">
                      <img
                        src={BRAND_VISUALS.mobileAppPreview.src}
                        alt={BRAND_VISUALS.mobileAppPreview.alt}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'ai-assistant' && (
                  <div className="overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#F7F5F0] shadow-[0_20px_48px_-24px_rgba(17,19,24,0.18)]">
                    {/* Top Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DFD7] bg-[#111318] px-5 py-3.5 text-[#FFFFFF]">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E05A2B] text-[#FFFFFF]">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-xs font-bold">
                            Business AI Assistant
                          </p>
                          <p className="text-[11px] text-[#B8BCC8]">
                            {activeScenario.channel}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-md bg-white/10 px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.1em] text-[#F7F5F0] uppercase">
                        Interactive Demo
                      </span>
                    </div>

                    {/* Interactive Sample Prompt Buttons */}
                    <div className="border-b border-[#E2DFD7] bg-[#FFFFFF] px-5 py-3.5">
                      <p className="font-display text-[10px] font-bold tracking-[0.12em] text-[#4A4E5A] uppercase">
                        Try a sample customer question
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {AI_SCENARIOS.map((scenario) => {
                          const active = scenario.id === selectedPromptId;
                          return (
                            <button
                              key={scenario.id}
                              type="button"
                              onClick={() => setSelectedPromptId(scenario.id)}
                              className={`rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                                active
                                  ? 'border-[#E05A2B] bg-[#E05A2B] text-[#FFFFFF]'
                                  : 'border-[#E2DFD7] bg-[#F7F5F0] text-[#111318] hover:border-[#111318]/40 hover:bg-[#FFFFFF]'
                              }`}
                            >
                              “{scenario.userPrompt}”
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Simulated Conversation Feed */}
                    <div className="space-y-4 p-5">
                      <div className="flex justify-end">
                        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#111318] px-4 py-3 text-sm leading-relaxed text-[#FFFFFF]">
                          {activeScenario.userPrompt}
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E05A2B]/12 text-[#E05A2B]">
                          <Bot className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[#E2DFD7] bg-[#FFFFFF] px-4 py-3 text-sm leading-relaxed text-[#111318] shadow-xs">
                          {activeScenario.aiReply}
                        </div>
                      </div>

                      {/* Structured Handoff Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2DFD7] bg-[#FFFFFF] px-4 py-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#E05A2B]"
                            aria-hidden="true"
                          />
                          <span className="font-display text-xs font-bold text-[#111318]">
                            {activeScenario.handoffTag}
                          </span>
                        </div>
                        <span className="text-xs text-[#4A4E5A]">
                          {activeScenario.handoffDetail}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'automation-flow' && (
                  <div className="rounded-2xl border border-white/12 bg-[#171A23] p-5 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.75)] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <p className="font-display text-[10px] font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                          Sample Lead-to-CRM Workflow
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-[#FFFFFF]">
                          Watch how an incoming lead is handled automatically
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={runSampleFlow}
                        disabled={isFlowRunning}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#E05A2B] px-3.5 py-2 font-display text-xs font-bold text-[#FFFFFF] whitespace-nowrap transition-colors hover:bg-[#C44A20] disabled:cursor-not-allowed disabled:opacity-65"
                      >
                        {isFlowRunning ? (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            Running Flow...
                          </>
                        ) : (
                          <>
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            Replay Sample Flow
                          </>
                        )}
                      </button>
                    </div>

                    <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {AUTOMATION_NODES.map((node, index) => {
                        const StepIcon = node.icon;
                        const stepNum = index + 1;
                        const isDone = completedStep >= stepNum;
                        const isCurrent =
                          isFlowRunning && completedStep === stepNum;

                        return (
                          <li
                            key={node.id}
                            className={`rounded-xl border p-4 transition-all duration-500 ${
                              isDone
                                ? 'border-[#E05A2B]/65 bg-[#E05A2B]/12 text-[#FFFFFF]'
                                : 'border-white/10 bg-white/[0.03] text-[#B8BCC8]'
                            } ${isCurrent ? 'scale-[1.01] shadow-[0_0_24px_-6px_rgba(224,90,43,0.45)]' : ''}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-500 ${
                                  isDone
                                    ? 'bg-[#E05A2B] text-[#FFFFFF]'
                                    : 'bg-white/10 text-[#9FA5B4]'
                                }`}
                              >
                                <StepIcon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <span className="font-display text-[10px] font-bold tracking-[0.12em] uppercase">
                                {isDone ? 'Completed' : `Step ${node.step}`}
                              </span>
                            </div>

                            <h3 className="mt-3 font-display text-sm font-bold text-[#FFFFFF]">
                              {node.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] font-semibold text-[#E05A2B]">
                              {node.channel}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#C6C9D2]">
                              {node.detail}
                            </p>
                          </li>
                        );
                      })}
                    </ol>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs">
                      <span className="font-medium text-[#C6C9D2]">
                        {completedStep === AUTOMATION_NODES.length
                          ? 'Flow complete: Lead replied, logged to CRM, and follow-up scheduled automatically.'
                          : 'Running automated steps from lead capture to team handoff...'}
                      </span>
                      <span className="font-display text-[11px] font-bold text-[#E05A2B] tabular-nums">
                        {completedStep}/{AUTOMATION_NODES.length} steps
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Plain-English Details & CTA Panel (5 cols) */}
              <div
                key={`details-${activeTab}`}
                className="showcase-panel-enter flex flex-col justify-between lg:col-span-5"
              >
                <div>
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                    {currentTab.category}
                  </span>
                  <h3
                    className={`mt-2.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${
                      isDarkStage ? 'text-[#FFFFFF]' : 'text-[#111318]'
                    }`}
                  >
                    {currentTab.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed sm:text-base ${
                      isDarkStage ? 'text-[#C6C9D2]' : 'text-[#4A4E5A]'
                    }`}
                  >
                    {currentTab.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {currentTab.highlights.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-3 text-sm leading-relaxed ${
                          isDarkStage ? 'text-[#E7E5DF]' : 'text-[#2B2F3A]'
                        }`}
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E05A2B]/15 text-[#E05A2B]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-8 border-t pt-6 ${
                    isDarkStage ? 'border-white/12' : 'border-[#E2DFD7]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(
                        currentTab.serviceValue,
                        currentTab.goalSummary
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E05A2B] px-6 py-3.5 font-display text-sm font-bold text-[#FFFFFF] shadow-[0_12px_28px_-10px_rgba(224,90,43,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#C44A20]"
                  >
                    {currentTab.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p
                    className={`mt-3 text-xs ${
                      isDarkStage ? 'text-[#9FA5B4]' : 'text-[#6A6E7A]'
                    }`}
                  >
                    Sample concept preview — every website, app, and workflow is
                    custom-built for your brand.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
