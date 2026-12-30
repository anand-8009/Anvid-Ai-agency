import { useState } from 'react';
import { ArrowUpRight, Calculator, RotateCcw } from 'lucide-react';

type CurrencyCode = 'USD' | 'INR';

interface WorkflowPreset {
  id: string;
  label: string;
  serviceValue: string;
  defaultTeamSize: number;
  defaultHoursPerPerson: number;
  defaultAutomationPct: number;
  summaryContext: string;
}

const WORKFLOW_PRESETS: WorkflowPreset[] = [
  {
    id: 'lead-ops',
    label: 'Lead Qualification & CRM',
    serviceValue: 'AI Agents & Automation',
    defaultTeamSize: 3,
    defaultHoursPerPerson: 8,
    defaultAutomationPct: 60,
    summaryContext: 'manual lead intake, qualification, and CRM data entry',
  },
  {
    id: 'support',
    label: 'Customer Support Triage',
    serviceValue: 'AI Agents & Automation',
    defaultTeamSize: 4,
    defaultHoursPerPerson: 10,
    defaultAutomationPct: 55,
    summaryContext: 'repetitive Tier-1 customer inquiries and ticket routing',
  },
  {
    id: 'reporting',
    label: 'Reporting & Data Sync',
    serviceValue: 'Intelligent Workflows & Integrations',
    defaultTeamSize: 2,
    defaultHoursPerPerson: 9,
    defaultAutomationPct: 70,
    summaryContext: 'cross-tool spreadsheet consolidation and weekly reporting',
  },
  {
    id: 'custom-ops',
    label: 'Custom Internal Workflow',
    serviceValue: 'Custom AI Solutions',
    defaultTeamSize: 5,
    defaultHoursPerPerson: 6,
    defaultAutomationPct: 50,
    summaryContext: 'specialized internal operational tasks and approvals',
  },
];

interface TransformationCalculatorProps {
  onApplyEstimate: (serviceValue: string, goalSummary: string) => void;
}

export function TransformationCalculator({
  onApplyEstimate,
}: TransformationCalculatorProps) {
  const [presetId, setPresetId] = useState<string>(WORKFLOW_PRESETS[0].id);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [teamSize, setTeamSize] = useState<number>(
    WORKFLOW_PRESETS[0].defaultTeamSize
  );
  const [hoursPerPerson, setHoursPerPerson] = useState<number>(
    WORKFLOW_PRESETS[0].defaultHoursPerPerson
  );
  const [hourlyRate, setHourlyRate] = useState<number>(45);
  const [automationPct, setAutomationPct] = useState<number>(
    WORKFLOW_PRESETS[0].defaultAutomationPct
  );

  const activePreset =
    WORKFLOW_PRESETS.find((item) => item.id === presetId) ?? WORKFLOW_PRESETS[0];

  const handleSelectPreset = (preset: WorkflowPreset) => {
    setPresetId(preset.id);
    setTeamSize(preset.defaultTeamSize);
    setHoursPerPerson(preset.defaultHoursPerPerson);
    setAutomationPct(preset.defaultAutomationPct);
  };

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    if (nextCurrency === currency) return;
    setCurrency(nextCurrency);
    setHourlyRate(nextCurrency === 'USD' ? 45 : 1200);
  };

  const handleReset = () => {
    handleSelectPreset(activePreset);
    setHourlyRate(currency === 'USD' ? 45 : 1200);
  };

  // Calculations (strictly transparent math based on user's own inputs)
  const weeklyManualHours = teamSize * hoursPerPerson;
  const weeklyHoursReclaimed = Math.round(
    weeklyManualHours * (automationPct / 100)
  );
  const monthlyHoursReclaimed = Math.round(weeklyHoursReclaimed * 4.33);
  const annualHoursReclaimed = Math.round(weeklyHoursReclaimed * 50);
  const annualCapacityValue = annualHoursReclaimed * hourlyRate;
  const monthlyCapacityValue = monthlyHoursReclaimed * hourlyRate;
  const fteEquivalent = (weeklyHoursReclaimed / 40).toFixed(1);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleSendToConsultation = () => {
    const summary = `Operational Estimate (${activePreset.label}): Currently ~${weeklyManualHours} manual hrs/week across ${teamSize} team member(s) on ${activePreset.summaryContext}. At a ${automationPct}% planning target, we could reclaim ~${monthlyHoursReclaimed} hrs/month (~${formatMoney(
      annualCapacityValue
    )}/year in team capacity). Looking to validate realistic scope in a free discovery consultation.`;
    onApplyEstimate(activePreset.serviceValue, summary);
  };

  const minRate = currency === 'USD' ? 15 : 300;
  const maxRate = currency === 'USD' ? 160 : 4000;
  const stepRate = currency === 'USD' ? 5 : 100;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="border-t border-[#E2DFD7] bg-[#FFFFFF] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
              Operational Drag Estimator
            </p>
            <h2
              id="calculator-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
            >
              Calculate What Manual Work Is Quietly Costing You
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
              Plug in your own team numbers to estimate how many hours and how
              much operational capacity can be reclaimed when repetitive work is
              engineered out.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Inputs Panel */}
          <div className="rounded-2xl border border-[#E2DFD7] bg-[#F7F5F0] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DFD7] pb-4">
              <div className="flex items-center gap-2">
                <Calculator
                  className="h-4 w-4 text-[#E05A2B]"
                  aria-hidden="true"
                />
                <span className="font-display text-xs font-bold tracking-[0.1em] text-[#111318] uppercase">
                  Configure Your Current Workflow
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div
                  role="group"
                  aria-label="Select currency"
                  className="inline-flex rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] p-0.5"
                >
                  {(['USD', 'INR'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleCurrencyChange(code)}
                      aria-pressed={currency === code}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors duration-150 ${
                        currency === code
                          ? 'bg-[#111318] text-[#FFFFFF]'
                          : 'text-[#4A4E5A] hover:text-[#111318]'
                      }`}
                    >
                      {code === 'USD' ? 'USD ($)' : 'INR (₹)'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset workflow defaults"
                  aria-label="Reset workflow defaults"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] text-[#4A4E5A] transition-colors duration-150 hover:border-[#111318] hover:text-[#111318]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Workflow Preset Selector */}
            <div className="mt-5">
              <p className="text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase">
                1. Choose a workflow bottleneck
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {WORKFLOW_PRESETS.map((preset) => {
                  const isActive = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      aria-pressed={isActive}
                      className={`cursor-pointer rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors duration-150 ${
                        isActive
                          ? 'border-[#111318] bg-[#111318] text-[#FFFFFF]'
                          : 'border-[#E2DFD7] bg-[#FFFFFF] text-[#111318] hover:border-[#111318]/40'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Range Controls */}
            <div className="mt-7 space-y-6">
              {/* Team Members */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="calc-team-size"
                    className="font-semibold text-[#111318]"
                  >
                    Team members involved in this workflow
                  </label>
                  <span className="font-display text-sm font-extrabold text-[#111318] tabular-nums">
                    {teamSize} {teamSize === 1 ? 'person' : 'people'}
                  </span>
                </div>
                <input
                  id="calc-team-size"
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E2DFD7] accent-[#E05A2B]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#4A4E5A] tabular-nums">
                  <span>1</span>
                  <span>25</span>
                </div>
              </div>

              {/* Manual Hours per Person */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="calc-hours"
                    className="font-semibold text-[#111318]"
                  >
                    Repetitive manual hours per person, per week
                  </label>
                  <span className="font-display text-sm font-extrabold text-[#111318] tabular-nums">
                    {hoursPerPerson} hrs/wk
                  </span>
                </div>
                <input
                  id="calc-hours"
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={hoursPerPerson}
                  onChange={(e) => setHoursPerPerson(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E2DFD7] accent-[#E05A2B]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#4A4E5A] tabular-nums">
                  <span>2 hrs</span>
                  <span>Total today: {weeklyManualHours} hrs/wk</span>
                  <span>30 hrs</span>
                </div>
              </div>

              {/* Blended Hourly Cost */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="calc-rate"
                    className="font-semibold text-[#111318]"
                  >
                    Average fully-loaded hourly team cost ({currency})
                  </label>
                  <span className="font-display text-sm font-extrabold text-[#111318] tabular-nums">
                    {formatMoney(hourlyRate)}/hr
                  </span>
                </div>
                <input
                  id="calc-rate"
                  type="range"
                  min={minRate}
                  max={maxRate}
                  step={stepRate}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E2DFD7] accent-[#E05A2B]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#4A4E5A] tabular-nums">
                  <span>{formatMoney(minRate)}</span>
                  <span>{formatMoney(maxRate)}</span>
                </div>
              </div>

              {/* Automation Planning Target */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="calc-automation"
                    className="font-semibold text-[#111318]"
                  >
                    Target portion shifted to automation (planning assumption)
                  </label>
                  <span className="font-display text-sm font-extrabold text-[#E05A2B] tabular-nums">
                    {automationPct}%
                  </span>
                </div>
                <input
                  id="calc-automation"
                  type="range"
                  min={30}
                  max={80}
                  step={5}
                  value={automationPct}
                  onChange={(e) => setAutomationPct(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E2DFD7] accent-[#E05A2B]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#4A4E5A] tabular-nums">
                  <span>30% (Conservative)</span>
                  <span>55% (Balanced)</span>
                  <span>80% (High-structure)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Output Panel (Deep Obsidian Contrast) */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#111318] p-6 text-[#F7F5F0] sm:p-8 lg:col-span-5">
            <div>
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Illustrative Capacity Projection
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-[#FFFFFF]">
                {activePreset.label}
              </h3>

              {/* Primary Annual Value Highlight */}
              <div className="mt-6 rounded-xl border border-[#2B303B] bg-[#1B1E26] p-5">
                <p className="font-display text-[11px] font-bold tracking-[0.1em] text-[#C6C9D2] uppercase">
                  Estimated Annual Capacity Reclaimed
                </p>
                <p className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#FFFFFF] tabular-nums sm:text-[2.6rem]">
                  {formatMoney(annualCapacityValue)}
                </p>
                <p className="mt-1.5 text-xs text-[#9DA1AE] tabular-nums">
                  Approx. {formatMoney(monthlyCapacityValue)} / month across 50
                  working weeks
                </p>
              </div>

              {/* Secondary Breakdown Metrics */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#262A34] bg-[#1B1E26]/70 p-4">
                  <p className="font-display text-[10px] font-bold tracking-[0.1em] text-[#9DA1AE] uppercase">
                    Hours Saved / Month
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-extrabold text-[#E05A2B] tabular-nums">
                    {monthlyHoursReclaimed.toLocaleString()} hrs
                  </p>
                  <p className="mt-1 text-[11px] text-[#A6AAB6] tabular-nums">
                    {weeklyHoursReclaimed} hrs every week
                  </p>
                </div>

                <div className="rounded-xl border border-[#262A34] bg-[#1B1E26]/70 p-4">
                  <p className="font-display text-[10px] font-bold tracking-[0.1em] text-[#9DA1AE] uppercase">
                    Equivalent Focus Freed
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-extrabold text-[#FFFFFF] tabular-nums">
                    {fteEquivalent} FTE
                  </p>
                  <p className="mt-1 text-[11px] text-[#A6AAB6]">
                    Redirected to growth work
                  </p>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#9DA1AE]">
                <strong className="font-semibold text-[#C6C9D2]">
                  Planning note:
                </strong>{' '}
                Figures above are mathematical estimates derived strictly from
                your inputs and chosen assumption—not guaranteed results. We
                audit exact feasibility and technical ROI during your free
                consultation.
              </p>
            </div>

            <div className="mt-7 border-t border-[#262A34] pt-6">
              <button
                type="button"
                onClick={handleSendToConsultation}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E05A2B] px-5 py-3.5 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#C44A20]"
              >
                <span>Validate This Estimate in a Free Audit</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
