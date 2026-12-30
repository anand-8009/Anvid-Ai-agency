import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROBLEMS_WE_SOLVE, type ProblemGroup } from '../data/agencyContent';

interface ProblemsSectionProps {
  onStartConsultation: () => void;
}

const FILTER_OPTIONS: { id: ProblemGroup; label: string }[] = [
  { id: 'all', label: 'All Bottlenecks' },
  { id: 'revenue', label: 'Revenue & Sales' },
  { id: 'operations', label: 'Operations & Scale' },
];

export function ProblemsSection({ onStartConsultation }: ProblemsSectionProps) {
  const [activeGroup, setActiveGroup] = useState<ProblemGroup>('all');

  const visibleItems =
    activeGroup === 'all'
      ? PROBLEMS_WE_SOLVE
      : PROBLEMS_WE_SOLVE.filter((item) => item.group === activeGroup);

  return (
    <section
      id="problems"
      aria-labelledby="problems-heading"
      className="bg-[#111318] py-20 text-[#F7F5F0] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                The Cost of Staying Manual
              </p>
              <h2
                id="problems-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl"
              >
                What Stalls Your Business Today—And What Changes Tomorrow
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C6C9D2] sm:text-base">
                Buyers do not invest in automation for novelty. They invest
                because manual handoffs, slow responses, and disconnected tools
                quietly tax growth every single week.
              </p>

              {/* Interactive Focus Filter */}
              <div
                role="tablist"
                aria-label="Filter business bottlenecks"
                className="mt-6 flex flex-wrap gap-2"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeGroup === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveGroup(option.id)}
                      className={`cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                        isActive
                          ? 'border-[#E05A2B] bg-[#E05A2B] text-[#FFFFFF]'
                          : 'border-[#2D323E] bg-[#1B1E26] text-[#C6C9D2] hover:border-[#F7F5F0]/40 hover:text-[#FFFFFF]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onStartConsultation}
                className="mt-8 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#FFFFFF] px-5 py-3 font-display text-xs font-bold tracking-[0.04em] text-[#111318] uppercase transition-colors duration-150 hover:bg-[#E05A2B] hover:text-[#FFFFFF]"
              >
                <span>Fix Your Biggest Bottleneck</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Transformation Ledger */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#262A34] border-y border-[#262A34]">
              {visibleItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 gap-5 py-6 md:grid-cols-12 md:items-start md:gap-6"
                >
                  {/* Current Reality */}
                  <div className="md:col-span-5">
                    <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[#9DA1AE] uppercase tabular-nums">
                      0{idx + 1} · {item.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#FFFFFF]">
                      {item.problem}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A6AAB6]">
                      {item.operationalCost}
                    </p>
                  </div>

                  {/* Direction Indicator */}
                  <div className="hidden md:col-span-1 md:flex md:justify-center md:pt-5">
                    <ArrowRight
                      className="h-4 w-4 text-[#E05A2B]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Engineered Transformation */}
                  <div className="rounded-xl border border-[#262A34] bg-[#1B1E26] p-4 md:col-span-6">
                    <p className="font-display text-[11px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase">
                      What Changes After
                    </p>
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#FFFFFF]">
                      {item.transformationShift}
                    </p>
                    <p className="mt-2.5 border-t border-[#2B303B] pt-2.5 text-xs leading-relaxed text-[#C6C9D2]">
                      <span className="font-semibold text-[#F7F5F0]">
                        How we build it:{' '}
                      </span>
                      {item.anvidSolution}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
