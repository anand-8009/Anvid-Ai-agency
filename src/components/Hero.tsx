import { useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Globe,
  Megaphone,
  Zap,
} from 'lucide-react';
import { BRAND_VISUALS } from '../data/brandVisuals';

interface HeroProps {
  onBookConsultation: () => void;
  onSelectService: (serviceValue: string, goalSummary?: string) => void;
}

interface HeroSystemNode {
  id: string;
  code: string;
  label: string;
  shortRole: string;
  headline: string;
  outcome: string;
  serviceValue: string;
  goalSummary: string;
  icon: typeof Globe;
}

const HERO_SYSTEM_NODES: HeroSystemNode[] = [
  {
    id: 'web-app',
    code: '01',
    label: 'Web & Mobile',
    shortRole: 'Convert Traffic',
    headline: 'High-speed websites & custom apps built to win buyer trust.',
    outcome:
      'Replace dated pages with fast, modern web portals and iOS/Android apps engineered to turn visitors into inquiries.',
    serviceValue: 'Website Development',
    goalSummary:
      'Looking to build or upgrade our business website or custom mobile/web application.',
    icon: Globe,
  },
  {
    id: 'social',
    code: '02',
    label: 'Social Growth',
    shortRole: 'Bring Demand',
    headline: 'Consistent social content & targeted ads that generate leads.',
    outcome:
      'Structured content calendars, reels, and performance campaigns across Instagram and LinkedIn that feed your pipeline.',
    serviceValue: 'Social Media Marketing',
    goalSummary:
      'Looking to grow leads through social media content and targeted ad campaigns.',
    icon: Megaphone,
  },
  {
    id: 'ai',
    code: '03',
    label: 'AI Assistant',
    shortRole: 'Reply in Seconds',
    headline: '24/7 website & WhatsApp AI assistants trained on your business.',
    outcome:
      'Answer buyer questions accurately around the clock, qualify prospects, and route hot leads straight to your team.',
    serviceValue: 'AI Integration',
    goalSummary:
      'Looking to integrate a 24/7 AI assistant on our website, app, or WhatsApp.',
    icon: Bot,
  },
  {
    id: 'automation',
    code: '04',
    label: 'Automation',
    shortRole: 'Zero Manual Admin',
    headline: 'Connected CRM, WhatsApp, email, and invoicing workflows.',
    outcome:
      'Eliminate repetitive copy-paste work so every new inquiry is logged, followed up, and tracked automatically.',
    serviceValue: 'Business Automation',
    goalSummary:
      'Looking to automate our lead follow-ups, CRM updates, and repetitive daily workflows.',
    icon: Zap,
  },
];

const MARQUEE_CAPABILITIES: string[] = [
  'Website Development',
  'iOS & Android App Development',
  '24/7 AI Integration',
  'Social Media Marketing',
  'Business Workflow Automation',
  'WhatsApp & CRM Pipelines',
  'IIT & NIT Founded Engineering',
  'Serving India, US, UK & Global B2B',
];

export function Hero({ onBookConsultation, onSelectService }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeNodeId, setActiveNodeId] = useState<string>(
    HERO_SYSTEM_NODES[0].id
  );

  const activeNode =
    HERO_SYSTEM_NODES.find((node) => node.id === activeNodeId) ??
    HERO_SYSTEM_NODES[0];
  const ActiveNodeIcon = activeNode.icon;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = `${event.clientX - rect.left}px`;
    const y = `${event.clientY - rect.top}px`;
    el.style.setProperty('--mx', x);
    el.style.setProperty('--my', y);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="bg-hero-obsidian relative overflow-hidden text-[#FFFFFF]"
    >
      {/* Precision Architectural Grid Fade */}
      <div
        aria-hidden="true"
        className="bg-grid-dark mask-radial-fade pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Razor-Sharp B2B Hook */}
          <div className="lg:col-span-6">
            <div className="animate-hero-in flex flex-wrap items-center gap-2 text-xs font-medium text-[#B9BDC9]">
              <span className="font-mono-tech text-[#E05A2B]">ANVID AI AGENCY</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>IIT &amp; NIT Founded</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>India, US &amp; UK</span>
            </div>

            <h1 className="animate-hero-delay-1 mt-5 font-display text-[clamp(2.65rem,5.2vw,4.45rem)] leading-[1.03] font-black tracking-[-0.035em] text-[#FFFFFF]">
              Build Smarter.
              <span className="block text-[#E05A2B]">Convert Faster.</span>
            </h1>

            <p className="animate-hero-delay-2 mt-6 max-w-xl text-base leading-relaxed text-[#C6C9D4] sm:text-lg">
              We engineer modern websites, custom apps, AI assistants, social
              media campaigns, and automated workflows—one unified B2B partner
              for faster growth and fewer manual bottlenecks.
            </p>

            {/* Focused Dual CTA */}
            <div className="animate-hero-delay-2 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#E05A2B] px-6 py-3.5 font-display text-sm font-bold text-[#FFFFFF] shadow-[0_14px_34px_-10px_rgba(224,90,43,0.7)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#C44A20]"
              >
                <span>Book a Strategy Call</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#showcase"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/18 bg-white/[0.04] px-6 py-3.5 font-display text-sm font-bold text-[#FFFFFF] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.08]"
              >
                <span>See Live Previews</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Clean Unboxed B2B Reassurance Line */}
            <div className="animate-hero-delay-2 mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/10 pt-6 text-xs text-[#9EA4B4]">
              <span>Single service or full growth stack</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>Private custom quote after discovery</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>Direct engineer-led delivery</span>
            </div>
          </div>

          {/* Right Column: Interactive Living B2B Growth Engine Stage */}
          <div className="animate-hero-delay-1 lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#121621]/95 p-5 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.85)] sm:p-6">
              {/* Top Architectural Preview Strip */}
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0B0D12]">
                <img
                  src={BRAND_VISUALS.heroArchitecture.src}
                  alt={BRAND_VISUALS.heroArchitecture.alt}
                  className="h-36 w-full object-cover object-center opacity-80 sm:h-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D12] via-[#0B0D12]/60 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] font-medium text-[#E05A2B]">
                      CONNECTED B2B GROWTH STACK
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#B9BDC9]">
                      4 INTERACTIVE MODULES
                    </span>
                  </div>
                  <p className="max-w-xs font-display text-sm font-bold text-[#FFFFFF] sm:text-base">
                    Click any module below to inspect how the pieces work together.
                  </p>
                </div>
              </div>

              {/* Connected SVG Light-Beam Flow Between 4 Interactive Nodes */}
              <div className="relative mt-5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 44"
                  className="pointer-events-none hidden h-7 w-full sm:block"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 75 6 L 75 22 L 525 22 L 525 6"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 225 6 L 225 22 M 375 6 L 375 22 M 300 22 L 300 42"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 75 6 L 75 22 L 300 22 L 300 42"
                    fill="none"
                    stroke="#E05A2B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="animate-beam"
                  />
                  <path
                    d="M 525 6 L 525 22 L 300 22 L 300 42"
                    fill="none"
                    stroke="#E05A2B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="animate-beam-slow"
                  />
                </svg>

                {/* 4 Interactive System Nodes */}
                <div
                  role="tablist"
                  aria-label="Anvid core B2B growth modules"
                  className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                >
                  {HERO_SYSTEM_NODES.map((node) => {
                    const Icon = node.icon;
                    const isSelected = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveNodeId(node.id)}
                        className={`group flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-all duration-150 ${
                          isSelected
                            ? 'border-[#E05A2B] bg-[#E05A2B]/14 text-[#FFFFFF]'
                            : 'border-white/10 bg-white/[0.03] text-[#C6C9D4] hover:border-white/25 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                              isSelected
                                ? 'bg-[#E05A2B] text-[#FFFFFF]'
                                : 'bg-white/8 text-[#D8DCE6] group-hover:text-[#FFFFFF]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="font-mono-tech text-[10px] text-[#8E95A6]">
                            {node.code}
                          </span>
                        </div>
                        <span className="mt-2.5 font-display text-xs font-bold text-[#FFFFFF]">
                          {node.label}
                        </span>
                        <span className="mt-0.5 text-[11px] text-[#9EA4B4]">
                          {node.shortRole}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Module Detail Readout */}
              <div
                key={activeNode.id}
                className="showcase-panel-enter mt-4 rounded-xl border border-white/10 bg-[#0B0D12]/90 p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[11px] text-[#E05A2B]">
                      MODULE {activeNode.code} · {activeNode.shortRole.toUpperCase()}
                    </p>
                    <h2 className="mt-1.5 font-display text-base font-bold text-[#FFFFFF]">
                      {activeNode.headline}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B9BDC9] sm:text-sm">
                      {activeNode.outcome}
                    </p>
                  </div>
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#E05A2B] sm:flex">
                    <ActiveNodeIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                  <span className="text-xs text-[#9EA4B4]">
                    Custom-built around your brand and existing tools
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(
                        activeNode.serviceValue,
                        activeNode.goalSummary
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-display text-xs font-bold text-[#E05A2B] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>Discuss {activeNode.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Modern B2B Capability Marquee */}
      <div
        aria-label="Anvid AI Agency core capabilities"
        className="relative overflow-hidden border-t border-white/10 bg-[#080A0F]/90 py-4"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES].map(
            (capability, index) => (
              <div
                key={`${capability}-${index}`}
                className="flex shrink-0 items-center gap-10"
              >
                <span className="font-display text-xs font-semibold tracking-[0.06em] text-[#C6C9D4] whitespace-nowrap">
                  {capability}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[#E05A2B]"
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
