import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  SERVICES,
  SOLUTIONS_USE_CASES,
  type SolutionUseCase,
} from '../data/agencyContent';

interface SolutionsSectionProps {
  onSelectService: (serviceFormValue: string, goalSummary?: string) => void;
}

export function SolutionsSection({ onSelectService }: SolutionsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    SOLUTIONS_USE_CASES[0].id
  );

  const activeSolution: SolutionUseCase =
    SOLUTIONS_USE_CASES.find((item) => item.id === selectedId) ??
    SOLUTIONS_USE_CASES[0];

  const matchingService = SERVICES.find(
    (s) => s.id === activeSolution.serviceId
  );

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="bg-[#FFFFFF] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
            Solutions &amp; Real-World Transformations
          </p>
          <h2
            id="solutions-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
          >
            See Exactly What Changes Inside Your Business
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
            Select a scenario to inspect the operational shift—and the
            human-guided workflow architecture we engineer behind it.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left selector list of 6 use cases */}
          <div
            role="tablist"
            aria-label="Business solution use cases"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {SOLUTIONS_USE_CASES.map((solution) => {
              const isSelected = solution.id === activeSolution.id;
              return (
                <button
                  key={solution.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(solution.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#111318] bg-[#111318] text-[#FFFFFF]'
                      : 'border-[#E2DFD7] bg-[#F7F5F0] text-[#111318] hover:border-[#111318]/40 hover:bg-[#EFECE4]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-xs font-extrabold text-[#E05A2B] tabular-nums">
                        {solution.index}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          isSelected ? 'text-[#C6C9D2]' : 'text-[#4A4E5A]'
                        }`}
                      >
                        {solution.audience}
                      </span>
                    </div>
                    <h3
                      className={`mt-1.5 font-display text-base font-bold ${
                        isSelected ? 'text-[#FFFFFF]' : 'text-[#111318]'
                      }`}
                    >
                      {solution.title}
                    </h3>
                  </div>
                  <ArrowRight
                    className={`mt-1 h-4 w-4 shrink-0 ${
                      isSelected ? 'text-[#E05A2B]' : 'text-[#4A4E5A]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right interactive transformation & architecture panel */}
          <div
            role="tabpanel"
            aria-label={activeSolution.title}
            className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#F7F5F0] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DFD7] pb-4">
                <span className="font-display text-xs font-bold tracking-[0.12em] text-[#E05A2B] uppercase">
                  Use Case {activeSolution.index} · Operational Shift
                </span>
                <span className="text-xs font-medium text-[#4A4E5A]">
                  {activeSolution.audience}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#111318]">
                {activeSolution.title}
              </h3>

              {/* Crisp Before -> After Shift Strip */}
              <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-[#E2DFD7] bg-[#FFFFFF] p-4 sm:grid-cols-2">
                <div>
                  <p className="font-display text-[10px] font-bold tracking-[0.1em] text-[#4A4E5A] uppercase">
                    Before
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A4E5A]">
                    {activeSolution.beforeShift}
                  </p>
                </div>
                <div className="border-t border-[#E2DFD7] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                  <p className="font-display text-[10px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase">
                    After Anvid
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-[#111318]">
                    {activeSolution.afterShift}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4A4E5A]">
                {activeSolution.explanation}
              </p>

              {/* Visual 4-Stage Workflow Illustration */}
              <div className="mt-6">
                <p className="mb-3 font-display text-[11px] font-bold tracking-[0.12em] text-[#4A4E5A] uppercase">
                  How the System Runs
                </p>

                <div className="bg-architectural-grid rounded-xl border border-[#E2DFD7] bg-[#FFFFFF] p-4 sm:p-5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeSolution.nodes.map((node, idx) => (
                      <div key={node.label} className="relative flex flex-col">
                        <div
                          className={`flex-1 rounded-xl border p-4 ${
                            node.accent
                              ? 'border-[#111318] bg-[#111318] text-[#FFFFFF]'
                              : 'border-[#E2DFD7] bg-[#F7F5F0] text-[#111318]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`font-display text-[10px] font-bold tracking-[0.12em] uppercase ${
                                node.accent
                                  ? 'text-[#E05A2B]'
                                  : 'text-[#4A4E5A]'
                              }`}
                            >
                              Step 0{idx + 1} · {node.stage}
                            </span>
                            {idx < activeSolution.nodes.length - 1 && (
                              <ArrowRight
                                className={`hidden h-3.5 w-3.5 sm:block ${
                                  node.accent
                                    ? 'text-[#E05A2B]'
                                    : 'text-[#4A4E5A]'
                                }`}
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <p
                            className={`mt-2 font-display text-sm font-bold ${
                              node.accent ? 'text-[#FFFFFF]' : 'text-[#111318]'
                            }`}
                          >
                            {node.label}
                          </p>
                          <p
                            className={`mt-1 text-xs leading-relaxed ${
                              node.accent ? 'text-[#C6C9D2]' : 'text-[#4A4E5A]'
                            }`}
                          >
                            {node.detail}
                          </p>
                        </div>

                        {idx < activeSolution.nodes.length - 1 && (
                          <div className="flex justify-center py-1 sm:hidden">
                            <ArrowDown
                              className="h-4 w-4 text-[#E05A2B]"
                              aria-hidden="true"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Deliverables & Direct Conversion Trigger */}
            <div className="mt-7 border-t border-[#E2DFD7] pt-5">
              <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[#4A4E5A] uppercase">
                What You Walk Away With
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeSolution.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-medium leading-snug text-[#111318]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E05A2B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2DFD7] pt-5">
                <span className="text-xs text-[#4A4E5A]">
                  Aligned Service:{' '}
                  <strong className="font-semibold text-[#111318]">
                    {matchingService?.title ?? 'Custom AI Solutions'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectService(
                      matchingService?.formValue ?? 'Custom AI Solutions',
                      `We want to implement "${activeSolution.title}" — shifting from "${activeSolution.beforeShift}" to "${activeSolution.afterShift}".`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#E05A2B] px-4 py-2.5 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#C44A20]"
                >
                  <span>Build This Transformation</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
