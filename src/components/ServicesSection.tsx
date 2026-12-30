import { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Check,
  Globe,
  Megaphone,
  Smartphone,
  Zap,
} from 'lucide-react';
import { SERVICES } from '../data/agencyContent';
import { BRAND_VISUALS } from '../data/brandVisuals';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (serviceFormValue: string, goalSummary?: string) => void;
}

const MINI_AI_PROMPTS = [
  {
    id: 'quote',
    label: 'Pricing & scope?',
    reply:
      'Every project is scoped on a free 20-min call so you get an exact timeline and private quote—no bloated retainers.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp bot?',
    reply:
      'Yes—we connect 24/7 AI assistants directly to WhatsApp and your CRM with instant human handoff when needed.',
  },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [miniPromptId, setMiniPromptId] = useState<string>(
    MINI_AI_PROMPTS[0].id
  );

  const webService = SERVICES[0];
  const appService = SERVICES[1];
  const aiService = SERVICES[2];
  const socialService = SERVICES[3];
  const autoService = SERVICES[4];

  const activeMiniPrompt =
    MINI_AI_PROMPTS.find((item) => item.id === miniPromptId) ??
    MINI_AI_PROMPTS[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white-gallery relative py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-semibold tracking-[0.12em] text-[#E05A2B] uppercase">
                Capabilities
              </p>
              <h2
                id="services-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B0D12] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
              >
                Five Core Capabilities. Engineered for Revenue.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4A4E5A] sm:text-base lg:col-span-5">
              Start with a single high-impact build or connect all five into one
              streamlined digital growth engine—managed by one team.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 12-Column Modern B2B Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Tile 01: Website Development (Wide 7-col Marquee Tile with Embedded Screen Preview) */}
          <Reveal className="lg:col-span-7">
            <article className="bento-card flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E2DA] bg-[#FFFFFF] p-7 sm:p-8">
              <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-12">
                <div className="md:col-span-7">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#4A4E5A]">
                    <span className="font-mono-tech text-[#E05A2B]">01</span>
                    <span aria-hidden="true">·</span>
                    <span>Conversion-First Engineering</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#0B0D12]">
                    {webService.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4E5A]">
                    {webService.whatYouGet}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {webService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#0B0D12]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#E05A2B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Embedded Visual Preview Frame */}
                <div className="md:col-span-5">
                  <div className="group overflow-hidden rounded-xl border border-[#E5E2DA] bg-[#F7F5F0]">
                    <div className="flex items-center justify-between border-b border-[#E5E2DA] bg-[#FFFFFF] px-3 py-2">
                      <span className="font-mono-tech text-[10px] text-[#4A4E5A]">
                        WEB UI PREVIEW
                      </span>
                      <Globe
                        className="h-3.5 w-3.5 text-[#E05A2B]"
                        aria-hidden="true"
                      />
                    </div>
                    <img
                      src={BRAND_VISUALS.webAppPreview.src}
                      alt={BRAND_VISUALS.webAppPreview.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#E5E2DA] pt-5">
                <span className="text-xs font-medium text-[#4A4E5A]">
                  Mobile-first · Fast load · SEO structured
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectService(
                      webService.formValue,
                      `I'd like to discuss ${webService.title} for my business.`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-display text-xs font-bold text-[#0B0D12] transition-colors hover:text-[#E05A2B]"
                >
                  <span>{webService.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>

          {/* Tile 02: AI Integration (5-col High-Contrast Deep Obsidian Interactive Tile) */}
          <Reveal delayMs={70} className="lg:col-span-5">
            <article className="bento-card bg-obsidian-atmosphere flex h-full flex-col justify-between rounded-2xl border border-white/10 p-7 text-[#FFFFFF] sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#B9BDC9]">
                    <span className="font-mono-tech text-[#E05A2B]">02</span>
                    <span aria-hidden="true">·</span>
                    <span>Live Interactive Capability</span>
                  </div>
                  <Bot className="h-4 w-4 text-[#E05A2B]" aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#FFFFFF]">
                  {aiService.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C6C9D4]">
                  {aiService.whatYouGet}
                </p>

                {/* Live Mini Interactive AI Demo inside the Bento Tile */}
                <div className="mt-5 rounded-xl border border-white/12 bg-white/[0.04] p-4">
                  <div className="flex flex-wrap gap-2">
                    {MINI_AI_PROMPTS.map((item) => {
                      const active = item.id === miniPromptId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMiniPromptId(item.id)}
                          className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                            active
                              ? 'border-[#E05A2B] bg-[#E05A2B] text-[#FFFFFF]'
                              : 'border-white/15 bg-white/[0.04] text-[#D8DCE6] hover:border-white/30'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                  <p
                    key={activeMiniPrompt.id}
                    className="showcase-panel-enter mt-3 text-xs leading-relaxed text-[#E7E9F0]"
                  >
                    {activeMiniPrompt.reply}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/12 pt-5">
                <span className="text-xs text-[#9EA4B4]">
                  Website · WhatsApp · Internal AI
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectService(
                      aiService.formValue,
                      `I'd like to discuss ${aiService.title} for my business.`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-display text-xs font-bold text-[#E05A2B] transition-colors hover:text-[#FFFFFF]"
                >
                  <span>{aiService.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>

          {/* Tile 03: App Development (4-col with Mobile Visual Peek) */}
          <Reveal delayMs={100} className="lg:col-span-4">
            <article className="bento-card flex h-full flex-col justify-between rounded-2xl border border-[#E5E2DA] bg-[#FFFFFF] p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-[#E05A2B]">
                    03 · MOBILE &amp; SAAS
                  </span>
                  <Smartphone
                    className="h-4 w-4 text-[#0B0D12]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#0B0D12]">
                  {appService.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E5A]">
                  {appService.shortBenefit}
                </p>

                <div className="group mt-5 overflow-hidden rounded-xl border border-[#E5E2DA] bg-[#0B0D12]">
                  <img
                    src={BRAND_VISUALS.mobileAppPreview.src}
                    alt={BRAND_VISUALS.mobileAppPreview.alt}
                    loading="lazy"
                    className="h-32 w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <ul className="mt-5 space-y-2">
                  {appService.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#0B0D12]"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#E05A2B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E5E2DA] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService(
                      appService.formValue,
                      `I'd like to discuss ${appService.title} for my business.`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-display text-xs font-bold text-[#0B0D12] transition-colors hover:text-[#E05A2B]"
                >
                  <span>{appService.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>

          {/* Tile 04: Social Media Marketing (4-col with Clean Campaign Channel Visual) */}
          <Reveal delayMs={140} className="lg:col-span-4">
            <article className="bento-card flex h-full flex-col justify-between rounded-2xl border border-[#E5E2DA] bg-[#FFFFFF] p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-[#E05A2B]">
                    04 · DEMAND &amp; REACH
                  </span>
                  <Megaphone
                    className="h-4 w-4 text-[#0B0D12]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#0B0D12]">
                  {socialService.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E5A]">
                  {socialService.shortBenefit}
                </p>

                {/* Clean Campaign Mix Diagram */}
                <div className="mt-5 rounded-xl border border-[#E5E2DA] bg-[#F7F5F0] p-4">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#4A4E5A]">
                    <span>Content + Paid Funnel Mix</span>
                    <span className="font-mono-tech text-[#E05A2B]">MONTHLY</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { name: 'Reels & Posts', height: 'h-12' },
                      { name: 'Lead Ads', height: 'h-16' },
                      { name: 'Retargeting', height: 'h-14' },
                    ].map((bar) => (
                      <div key={bar.name} className="flex flex-col justify-end">
                        <div className="flex h-16 items-end rounded-md bg-[#EAE6DC] p-1">
                          <div
                            className={`${bar.height} w-full rounded-sm bg-[#0B0D12] transition-colors duration-200 hover:bg-[#E05A2B]`}
                          />
                        </div>
                        <span className="mt-1.5 text-[10px] font-semibold text-[#4A4E5A]">
                          {bar.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <ul className="mt-5 space-y-2">
                  {socialService.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#0B0D12]"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#E05A2B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E5E2DA] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService(
                      socialService.formValue,
                      `I'd like to discuss ${socialService.title} for my business.`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-display text-xs font-bold text-[#0B0D12] transition-colors hover:text-[#E05A2B]"
                >
                  <span>{socialService.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>

          {/* Tile 05: Business Automation (4-col with Animated 3-Node SVG Pipeline) */}
          <Reveal delayMs={180} className="lg:col-span-4">
            <article className="bento-card flex h-full flex-col justify-between rounded-2xl border border-[#E5E2DA] bg-[#FFFFFF] p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-[#E05A2B]">
                    05 · OPERATIONS
                  </span>
                  <Zap className="h-4 w-4 text-[#0B0D12]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#0B0D12]">
                  {autoService.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E5A]">
                  {autoService.shortBenefit}
                </p>

                {/* Animated 3-Node Workflow Pipeline */}
                <div className="mt-5 rounded-xl border border-[#E5E2DA] bg-[#0B0D12] p-4 text-[#FFFFFF]">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-semibold">
                    <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5">
                      Lead Form
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 60 12"
                      className="h-3 w-10 shrink-0"
                    >
                      <line
                        x1="0"
                        y1="6"
                        x2="60"
                        y2="6"
                        stroke="rgba(255,255,255,0.18)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="0"
                        y1="6"
                        x2="60"
                        y2="6"
                        stroke="#E05A2B"
                        strokeWidth="2"
                        className="animate-beam"
                      />
                    </svg>
                    <span className="rounded-md border border-[#E05A2B]/60 bg-[#E05A2B]/15 px-2.5 py-1.5 text-[#FFFFFF]">
                      WhatsApp
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 60 12"
                      className="h-3 w-10 shrink-0"
                    >
                      <line
                        x1="0"
                        y1="6"
                        x2="60"
                        y2="6"
                        stroke="rgba(255,255,255,0.18)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="0"
                        y1="6"
                        x2="60"
                        y2="6"
                        stroke="#E05A2B"
                        strokeWidth="2"
                        className="animate-beam-slow"
                      />
                    </svg>
                    <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5">
                      CRM Sync
                    </span>
                  </div>
                  <p className="mt-3 font-mono-tech text-[10px] text-[#9EA4B4]">
                    Runs 24/7 with zero manual copy-paste
                  </p>
                </div>

                <ul className="mt-5 space-y-2">
                  {autoService.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#0B0D12]"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#E05A2B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E5E2DA] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService(
                      autoService.formValue,
                      `I'd like to discuss ${autoService.title} for my business.`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-display text-xs font-bold text-[#0B0D12] transition-colors hover:text-[#E05A2B]"
                >
                  <span>{autoService.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
