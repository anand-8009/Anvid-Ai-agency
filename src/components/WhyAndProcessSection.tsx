import { ArrowUpRight, Lock } from 'lucide-react';
import { ENGAGEMENT_OPTIONS, SIMPLE_PROCESS } from '../data/agencyContent';
import { BRAND_VISUALS } from '../data/brandVisuals';
import { Reveal } from './Reveal';

interface WhyAndProcessSectionProps {
  onSelectEngagement: (serviceValue: string, goalSummary: string) => void;
}

export function WhyAndProcessSection({
  onSelectEngagement,
}: WhyAndProcessSectionProps) {
  return (
    <section
      id="how-we-work"
      aria-labelledby="process-heading"
      className="bg-white-to-sand py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Simple 4-Step Process */}
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                How We Work
              </p>
              <h2
                id="process-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
              >
                Simple From First Call to Launch
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
                No confusing jargon or drawn-out contracts. Tell us what you
                want to build or improve, and we guide you through four clear
                steps.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#111318] shadow-[0_24px_50px_-24px_rgba(17,19,24,0.22)]">
                <img
                  src={BRAND_VISUALS.digitalInfrastructure.src}
                  alt={BRAND_VISUALS.digitalInfrastructure.alt}
                  className="h-44 w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/80 via-[#111318]/15 to-transparent" />
                <p className="absolute right-5 bottom-3.5 left-5 font-display text-xs font-bold tracking-[0.06em] text-[#FFFFFF]">
                  Clear milestones · Weekly updates · Zero guesswork
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="relative mt-12">
          {/* Desktop Horizontal Architectural Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-8 left-8 hidden h-px bg-[#E5E2DA] lg:block"
          />
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SIMPLE_PROCESS.map((item, idx) => (
              <li key={item.step} className="relative h-full">
                <Reveal delayMs={idx * 65} className="h-full">
                  <div className="group flex h-full flex-col rounded-2xl border border-[#E5E2DA] bg-[#FFFFFF] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#0B0D12]/30">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B0D12] text-xs font-semibold text-[#FFFFFF] transition-colors duration-200 group-hover:bg-[#E05A2B]">
                        {item.step}
                      </span>
                      <span className="font-mono-tech text-[10px] font-medium text-[#8E95A6]">
                        PHASE {item.step}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-lg font-extrabold tracking-tight text-[#0B0D12]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A4E5A]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Part 2: 3 Clear Ways to Work Together (Private Pricing) */}
        <div className="mt-20 border-t border-[#E2DFD7]/90 pt-16">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                  Flexible Engagement
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#111318] sm:text-3xl">
                  Start Small or Upgrade Everything Together
                </h3>
              </div>
              <p className="flex items-center gap-2 text-xs font-medium text-[#4A4E5A]">
                <Lock className="h-3.5 w-3.5 text-[#E05A2B]" aria-hidden="true" />
                <span>Custom pricing shared privately after your free call</span>
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ENGAGEMENT_OPTIONS.map((option, idx) => {
              const isFeatured = Boolean(option.featured);
              return (
                <Reveal key={option.id} delayMs={idx * 70}>
                  <article
                    className={`card-elevated flex h-full flex-col justify-between rounded-2xl border p-7 ${
                      isFeatured
                        ? 'bg-obsidian-atmosphere border-white/10 text-[#F7F5F0] shadow-[0_28px_60px_-26px_rgba(17,19,24,0.45)]'
                        : 'border-[#E2DFD7] bg-[#FFFFFF] text-[#111318]'
                    }`}
                  >
                    <div>
                      <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[#E05A2B] uppercase">
                        Option 0{idx + 1}
                      </p>
                      <h4
                        className={`mt-2 font-display text-xl font-extrabold tracking-tight ${
                          isFeatured ? 'text-[#FFFFFF]' : 'text-[#111318]'
                        }`}
                      >
                        {option.name}
                      </h4>
                      <p
                        className={`mt-2 text-xs font-semibold ${
                          isFeatured ? 'text-[#C6C9D2]' : 'text-[#4A4E5A]'
                        }`}
                      >
                        {option.bestFor}
                      </p>
                      <p
                        className={`mt-4 border-t pt-4 text-sm leading-relaxed ${
                          isFeatured
                            ? 'border-white/10 text-[#E6E8EE]'
                            : 'border-[#E2DFD7] text-[#4A4E5A]'
                        }`}
                      >
                        {option.examples}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectEngagement(
                          option.serviceValue,
                          `Interested in "${option.name}" (${option.bestFor}). Looking for a private quote after a free call.`
                        )
                      }
                      className={`mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 font-display text-xs font-bold tracking-[0.04em] uppercase transition-colors duration-150 ${
                        isFeatured
                          ? 'bg-[#E05A2B] text-[#FFFFFF] hover:bg-[#C44A20]'
                          : 'bg-[#111318] text-[#FFFFFF] hover:bg-[#E05A2B]'
                      }`}
                    >
                      <span>{option.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
