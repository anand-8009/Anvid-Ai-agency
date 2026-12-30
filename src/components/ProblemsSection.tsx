import { useState } from 'react';
import { ArrowRight, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { KEY_TRANSFORMATIONS } from '../data/agencyContent';
import { Reveal } from './Reveal';

interface ProblemsSectionProps {
  onStartConsultation: () => void;
}

export function ProblemsSection({ onStartConsultation }: ProblemsSectionProps) {
  const [weeklyManualHours, setWeeklyManualHours] = useState<number>(14);
  const [monthlyInquiries, setMonthlyInquiries] = useState<number>(120);

  const estimatedAnnualHoursSaved = Math.round(weeklyManualHours * 0.7 * 52);
  const estimatedWorkdaysReclaimed = Math.round(estimatedAnnualHoursSaved / 8);
  const annualLeadsHandled = monthlyInquiries * 12;

  return (
    <div className="bg-gradient-to-b from-[#F4F1E9] via-[#F4F1E9] to-[#FFFFFF] px-2 sm:px-4 lg:px-6">
      <section
        id="impact"
        aria-labelledby="impact-heading"
        className="bg-obsidian-atmosphere relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] py-20 text-[#F7F5F0] shadow-[0_32px_70px_-30px_rgba(11,13,18,0.6)] sm:rounded-[2.75rem] lg:py-28"
      >
        <div
          aria-hidden="true"
          className="bg-grid-dark mask-radial-fade pointer-events-none absolute inset-0 opacity-60"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="font-mono-tech text-xs font-semibold tracking-[0.12em] text-[#E05A2B] uppercase">
                Business Transformation
              </p>
              <h2
                id="impact-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
              >
                Buyers Don&apos;t Buy Software. They Buy Speed, Trust &amp; Reclaimed Hours.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C6C9D4] sm:text-base">
                Every website, app, AI assistant, and workflow we build is
                designed to replace manual friction with predictable momentum.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Clean Editorial Before -> After Shift Rows */}
            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
              {KEY_TRANSFORMATIONS.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 65}>
                  <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-start">
                    <div className="sm:col-span-3">
                      <span className="font-mono-tech text-[11px] font-semibold text-[#E05A2B]">
                        0{idx + 1} · {item.area.toUpperCase()}
                      </span>
                      <p className="mt-1 text-xs text-[#9EA4B4]">
                        {item.howWeHelp}
                      </p>
                    </div>

                    <div className="sm:col-span-4">
                      <p className="text-[11px] font-semibold text-[#8E95A6]">
                        Before
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#A8AEBC]">
                        {item.before}
                      </p>
                    </div>

                    <div className="sm:col-span-5">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#E05A2B]">
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        <span>After Anvid</span>
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[#FFFFFF]">
                        {item.after}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Right Column: Interactive B2B Time & Lead Impact Estimator */}
            <Reveal delayMs={120} className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-[#121621]/95 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono-tech text-[11px] font-semibold text-[#E05A2B]">
                      INTERACTIVE ROI ESTIMATOR
                    </p>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-[#FFFFFF]">
                      Estimate Your Team&apos;s Reclaimed Time
                    </h3>
                  </div>
                  <SlidersHorizontal
                    className="h-5 w-5 shrink-0 text-[#E05A2B]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6 space-y-6">
                  {/* Slider 1 */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="slider-manual-hours"
                        className="text-xs font-medium text-[#D8DCE6]"
                      >
                        Manual follow-up &amp; admin hours / week
                      </label>
                      <span className="font-mono-tech text-sm font-semibold text-[#FFFFFF]">
                        {weeklyManualHours} hrs/wk
                      </span>
                    </div>
                    <input
                      id="slider-manual-hours"
                      type="range"
                      min={4}
                      max={40}
                      step={2}
                      value={weeklyManualHours}
                      onChange={(e) =>
                        setWeeklyManualHours(Number(e.target.value))
                      }
                      className="anvid-slider mt-3 w-full"
                    />
                    <div className="mt-1.5 flex justify-between font-mono-tech text-[10px] text-[#8E95A6]">
                      <span>4 hrs</span>
                      <span>20 hrs</span>
                      <span>40 hrs</span>
                    </div>
                  </div>

                  {/* Slider 2 */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="slider-monthly-leads"
                        className="text-xs font-medium text-[#D8DCE6]"
                      >
                        Incoming website &amp; social inquiries / month
                      </label>
                      <span className="font-mono-tech text-sm font-semibold text-[#FFFFFF]">
                        {monthlyInquiries} / mo
                      </span>
                    </div>
                    <input
                      id="slider-monthly-leads"
                      type="range"
                      min={20}
                      max={500}
                      step={10}
                      value={monthlyInquiries}
                      onChange={(e) =>
                        setMonthlyInquiries(Number(e.target.value))
                      }
                      className="anvid-slider mt-3 w-full"
                    />
                    <div className="mt-1.5 flex justify-between font-mono-tech text-[10px] text-[#8E95A6]">
                      <span>20</span>
                      <span>250</span>
                      <span>500+</span>
                    </div>
                  </div>
                </div>

                {/* Live Calculated Output Grid */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="font-mono-tech text-[10px] text-[#9EA4B4] uppercase">
                      Est. Hours Saved / Yr
                    </p>
                    <p className="mt-1 font-display text-2xl font-black text-[#E05A2B] tabular-nums">
                      {estimatedAnnualHoursSaved.toLocaleString()} hrs
                    </p>
                    <p className="mt-1 text-[11px] text-[#B9BDC9] tabular-nums">
                      ~{estimatedWorkdaysReclaimed} full workdays back
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="font-mono-tech text-[10px] text-[#9EA4B4] uppercase">
                      Auto-Handled / Yr
                    </p>
                    <p className="mt-1 font-display text-2xl font-black text-[#FFFFFF] tabular-nums">
                      {annualLeadsHandled.toLocaleString()}
                    </p>
                    <p className="mt-1 text-[11px] text-[#B9BDC9]">
                      Instant AI + CRM follow-ups
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onStartConsultation}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#E05A2B] px-5 py-3.5 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase shadow-[0_14px_30px_-10px_rgba(224,90,43,0.6)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#C44A20]"
                >
                  <span>Scope My Custom Growth Plan</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <p className="mt-3 text-[11px] leading-relaxed text-[#8E95A6]">
                  Illustrative planning estimate assuming ~70% automation of
                  routine inquiry replies and CRM entry. Exact impact is scoped
                  during your free call.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
