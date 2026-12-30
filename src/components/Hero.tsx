import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_QUICK_GOALS, TRUST_PILLARS } from '../data/agencyContent';
import { HeroVisual } from './HeroVisual';

interface HeroProps {
  onBookConsultation: () => void;
  onSelectGoal: (serviceValue: string, goalSummary: string) => void;
}

export function Hero({ onBookConsultation, onSelectGoal }: HeroProps) {
  return (
    <section id="home" className="relative bg-[#F7F5F0]">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Transformation-First Hook & Conversion CTAs */}
          <div className="lg:col-span-6">
            <div className="mb-5 flex items-center gap-2.5">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M12 2L2 22H8.5L12 14.5Z" fill="#E05A2B" />
                <path d="M12 2L22 22H15.5L12 14.5Z" fill="#111318" />
              </svg>
              <span className="font-display text-[11px] font-bold tracking-[0.14em] text-[#4A4E5A] uppercase sm:text-xs">
                Human Intelligence · Artificial Intelligence · Real Business Growth
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.45rem,4.6vw,3.95rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-[#111318]">
              You Don&apos;t Buy AI.{' '}
              <span className="block text-[#E05A2B]">
                You Buy What Changes After.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4A4E5A] sm:text-lg">
              Faster lead response. Zero repetitive copy-paste work. Connected
              operations that scale without adding overhead. Our IITian and
              NITian engineers build the AI systems and web applications that
              turn daily friction into measurable business growth.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#E05A2B] px-6 py-3.5 font-display text-sm font-bold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#C44A20]"
              >
                <span>Book a Free Consultation</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#111318] bg-transparent px-6 py-3.5 font-display text-sm font-bold text-[#111318] transition-colors duration-150 hover:bg-[#111318] hover:text-[#FFFFFF]"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Interactive Conversion Accelerator: Pick the Shift You Want First */}
            <div className="mt-9 border-t border-[#E2DFD7] pt-6">
              <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[#4A4E5A] uppercase">
                Start with the shift you need most:
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {HERO_QUICK_GOALS.map((goal) => (
                  <button
                    key={goal.label}
                    type="button"
                    onClick={() =>
                      onSelectGoal(goal.serviceValue, goal.goalSummary)
                    }
                    className="group flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] px-3.5 py-2.5 text-left text-xs font-semibold text-[#111318] transition-colors duration-150 hover:border-[#E05A2B] hover:bg-[#111318] hover:text-[#FFFFFF]"
                  >
                    <span>{goal.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[#E05A2B]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Before vs After Transformation Studio */}
          <div className="lg:col-span-6">
            <HeroVisual onSelectGoal={onSelectGoal} />
          </div>
        </div>
      </div>

      {/* Section C: Trust & Credibility Strip (Grounded, Zero Fabricated Logos or Claims) */}
      <div
        aria-label="Core credibility pillars"
        className="border-y border-[#E2DFD7] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#E2DFD7] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {TRUST_PILLARS.map((pillar, index) => (
              <div
                key={pillar.title}
                className={`py-6 sm:px-5 lg:py-7 ${
                  index === 0 ? 'lg:pl-0' : ''
                } ${index === TRUST_PILLARS.length - 1 ? 'lg:pr-0' : ''}`}
              >
                <p className="font-display text-xs font-extrabold tracking-[0.04em] text-[#111318] uppercase">
                  {pillar.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4E5A]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
