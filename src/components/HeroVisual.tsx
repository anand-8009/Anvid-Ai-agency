import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface TransformationScenario {
  id: string;
  label: string;
  serviceValue: string;
  goalDraft: string;
  beforeHeadline: string;
  beforePoints: [string, string, string];
  beforeBottleneck: string;
  afterHeadline: string;
  inputs: [string, string, string];
  aiAction: string;
  humanRole: string;
  outputs: [string, string];
  shiftTakeaway: string;
}

const SCENARIOS: TransformationScenario[] = [
  {
    id: 'lead-pipeline',
    label: 'Lead Pipeline',
    serviceValue: 'AI Agents & Automation',
    goalDraft:
      'We want to transform our inbound lead handling from manual inbox triage to automated qualification and CRM routing.',
    beforeHeadline: 'Slow, reactive inbox handling',
    beforePoints: [
      'Inquiries sit unread across forms and email',
      'Team manually researches & copies data to CRM',
      'Delayed follow-ups hand ready buyers to competitors',
    ],
    beforeBottleneck: 'Manual triage slows every new opportunity',
    afterHeadline: 'Instant qualification & prepared sales calls',
    inputs: ['Website Forms', 'Inbound Email', 'CRM History'],
    aiAction: 'Qualify Scope & Route Owner',
    humanRole: 'High-Value Discovery Calls',
    outputs: ['Enriched CRM Deal', 'Ready Sales Brief'],
    shiftTakeaway:
      'Your sales team stops chasing spreadsheets and walks into qualified conversations prepared.',
  },
  {
    id: 'customer-support',
    label: 'Customer Support',
    serviceValue: 'AI Agents & Automation',
    goalDraft:
      'We want to automate repetitive Tier-1 customer support questions using our verified documentation while escalating complex cases cleanly.',
    beforeHeadline: 'Support teams buried in repeat questions',
    beforePoints: [
      'Same status & policy tickets answered manually all day',
      'Customers wait in long queues for simple answers',
      'Complex issues lack context during handoffs',
    ],
    beforeBottleneck: 'Linear headcount required for every spike in volume',
    afterHeadline: 'Grounded instant answers + clean escalations',
    inputs: ['Support Tickets', 'Approved Policies', 'Order APIs'],
    aiAction: 'Policy-Grounded Resolution',
    humanRole: 'Complex & Sensitive Cases',
    outputs: ['Immediate Resolution', 'Context-Rich Handoff'],
    shiftTakeaway:
      'Customers get accurate answers fast while specialists focus on accounts that truly need human empathy.',
  },
  {
    id: 'daily-operations',
    label: 'Operations Sync',
    serviceValue: 'Intelligent Workflows & Integrations',
    goalDraft:
      'We want to connect our disconnected CRM, billing, and operations tools so data syncs automatically and leadership gets clear reporting.',
    beforeHeadline: 'Disconnected tools & Friday spreadsheet work',
    beforePoints: [
      'CRM, billing, and project boards fall out of sync',
      'Hours lost manually reconciling CSV exports',
      'Leadership makes decisions on outdated numbers',
    ],
    beforeBottleneck: 'Fragmented systems create friction as you grow',
    afterHeadline: 'One synchronized operational backbone',
    inputs: ['CRM & Pipeline', 'Billing & Finance', 'Delivery Tools'],
    aiAction: 'Sync, Validate & Summarize',
    humanRole: 'Strategic Decisions & Control',
    outputs: ['Unified Live Data', 'Automated Briefings'],
    shiftTakeaway:
      'Every department runs off the same verified records without manual data entry or end-of-week fire drills.',
  },
];

interface HeroVisualProps {
  onSelectGoal: (serviceValue: string, goalSummary: string) => void;
}

export function HeroVisual({ onSelectGoal }: HeroVisualProps) {
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const [viewMode, setViewMode] = useState<'after' | 'before'>('after');

  const current =
    SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF]">
      {/* Top Bar: Scenario Tabs + Before/After Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DFD7] bg-[#FFFFFF] px-4 py-3.5 sm:px-5">
        <div
          role="tablist"
          aria-label="Choose business area to inspect transformation"
          className="flex flex-wrap items-center gap-1"
        >
          {SCENARIOS.map((scenario) => {
            const active = scenario.id === current.id;
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScenarioId(scenario.id)}
                className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  active
                    ? 'bg-[#F7F5F0] text-[#111318] ring-1 ring-[#111318]/20'
                    : 'text-[#4A4E5A] hover:text-[#111318]'
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>

        {/* Tactile Before vs After Segmented Toggle */}
        <div
          role="group"
          aria-label="Compare manual state versus Anvid transformed state"
          className="inline-flex rounded-lg border border-[#E2DFD7] bg-[#F7F5F0] p-0.5"
        >
          <button
            type="button"
            onClick={() => setViewMode('before')}
            aria-pressed={viewMode === 'before'}
            className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-bold tracking-[0.03em] transition-colors duration-150 ${
              viewMode === 'before'
                ? 'bg-[#111318] text-[#FFFFFF]'
                : 'text-[#4A4E5A] hover:text-[#111318]'
            }`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setViewMode('after')}
            aria-pressed={viewMode === 'after'}
            className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-bold tracking-[0.03em] transition-colors duration-150 ${
              viewMode === 'after'
                ? 'bg-[#E05A2B] text-[#FFFFFF]'
                : 'text-[#4A4E5A] hover:text-[#111318]'
            }`}
          >
            After Anvid
          </button>
        </div>
      </div>

      {/* Main Interactive Visual Canvas */}
      {viewMode === 'before' ? (
        <div className="bg-architectural-grid bg-[#F7F5F0] p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#E2DFD7] pb-3">
            <span className="font-display text-[11px] font-bold tracking-[0.12em] text-[#4A4E5A] uppercase">
              Current Reality · Manual Friction
            </span>
            <span className="text-xs font-semibold text-[#111318]">
              {current.beforeHeadline}
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {current.beforePoints.map((point, index) => (
              <div
                key={point}
                className="flex items-start gap-3.5 rounded-xl border border-dashed border-[#C9C5BB] bg-[#FFFFFF]/80 p-4"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EFECE4] font-display text-[11px] font-extrabold text-[#4A4E5A] tabular-nums">
                  0{index + 1}
                </span>
                <p className="text-sm font-medium text-[#111318]">{point}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2DFD7] bg-[#EFECE4] px-4 py-3">
            <p className="text-xs font-semibold text-[#4A4E5A]">
              Bottleneck:{' '}
              <span className="text-[#111318]">{current.beforeBottleneck}</span>
            </p>
            <button
              type="button"
              onClick={() => setViewMode('after')}
              className="inline-flex cursor-pointer items-center gap-1 font-display text-xs font-bold text-[#E05A2B] uppercase hover:text-[#C44A20]"
            >
              <span>See the After State</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-architectural-grid-dark bg-[#111318] px-4 py-5 text-[#F7F5F0] sm:px-5 sm:py-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#262A34] pb-3">
            <span className="font-display text-[11px] font-bold tracking-[0.12em] text-[#E05A2B] uppercase">
              After Anvid · Engineered Shift
            </span>
            <span className="text-xs font-semibold text-[#FFFFFF]">
              {current.afterHeadline}
            </span>
          </div>

          <svg
            viewBox="0 0 600 286"
            role="img"
            aria-label={`Transformed workflow for ${current.label}: ${current.inputs.join(
              ', '
            )} routed through the Anvid Human and AI Engine into ${current.outputs.join(
              ' and '
            )}.`}
            className="h-auto w-full"
          >
            {/* Routing lines: Inputs -> Core */}
            <path
              d="M 152 54 H 188 V 116 H 212"
              fill="none"
              stroke="#525766"
              strokeWidth="1.5"
            />
            <path
              d="M 152 146 H 212"
              fill="none"
              stroke="#E05A2B"
              strokeWidth="2"
            />
            <path
              d="M 152 238 H 188 V 176 H 212"
              fill="none"
              stroke="#525766"
              strokeWidth="1.5"
            />

            <circle cx="152" cy="54" r="3.5" fill="#9DA1AE" />
            <circle cx="152" cy="146" r="4" fill="#E05A2B" />
            <circle cx="152" cy="238" r="3.5" fill="#9DA1AE" />

            <polygon points="212,116 204,111.5 204,120.5" fill="#9DA1AE" />
            <polygon points="212,146 203,141 203,151" fill="#E05A2B" />
            <polygon points="212,176 204,171.5 204,180.5" fill="#9DA1AE" />

            {/* Routing lines: Core -> Outcomes */}
            <path
              d="M 388 108 H 416 V 92 H 442"
              fill="none"
              stroke="#E05A2B"
              strokeWidth="2"
            />
            <path
              d="M 388 184 H 416 V 200 H 442"
              fill="none"
              stroke="#F7F5F0"
              strokeWidth="1.5"
            />
            <polygon points="442,92 433,87 433,97" fill="#E05A2B" />
            <polygon points="442,200 433,195 433,205" fill="#F7F5F0" />

            {/* Left Column: Inputs */}
            <text
              x="14"
              y="18"
              fill="#9DA1AE"
              fontSize="9"
              fontWeight="700"
              fontFamily="Montserrat, sans-serif"
              letterSpacing="1.2"
            >
              EXISTING TOOLS
            </text>

            {current.inputs.map((inputLabel, index) => {
              const y = 30 + index * 92;
              return (
                <g key={inputLabel}>
                  <rect
                    x="14"
                    y={y}
                    width="138"
                    height="48"
                    rx="8"
                    fill="#1B1E26"
                    stroke={index === 1 ? '#E05A2B' : '#2D323E'}
                    strokeWidth="1.25"
                  />
                  <text
                    x="26"
                    y={y + 20}
                    fill="#9DA1AE"
                    fontSize="8"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    INPUT 0{index + 1}
                  </text>
                  <text
                    x="26"
                    y={y + 35}
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    {inputLabel}
                  </text>
                </g>
              );
            })}

            {/* Center Column: Anvid Core */}
            <text
              x="214"
              y="18"
              fill="#E05A2B"
              fontSize="9"
              fontWeight="700"
              fontFamily="Montserrat, sans-serif"
              letterSpacing="1.2"
            >
              ANVID ENGINE
            </text>

            <rect
              x="214"
              y="32"
              width="174"
              height="228"
              rx="12"
              fill="#1B1E26"
              stroke="#333845"
              strokeWidth="1.25"
            />

            {/* Signature Split-Stroke Upward Arrow Accent */}
            <g transform="translate(285, 46)">
              <path d="M16 0 L0 32 H10 L16 18 Z" fill="#E05A2B" />
              <path d="M16 0 L32 32 H22 L16 18 Z" fill="#F7F5F0" />
              <rect x="13.8" y="22" width="4.4" height="10" fill="#E05A2B" />
            </g>

            <text
              x="301"
              y="96"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="800"
              fontFamily="Montserrat, sans-serif"
              letterSpacing="0.9"
            >
              HUMAN + AI CORE
            </text>

            <rect
              x="226"
              y="110"
              width="150"
              height="62"
              rx="8"
              fill="#111318"
              stroke="#E05A2B"
              strokeWidth="1.1"
            />
            <text
              x="236"
              y="128"
              fill="#E05A2B"
              fontSize="8"
              fontWeight="700"
              fontFamily="Montserrat, sans-serif"
              letterSpacing="0.8"
            >
              AUTOMATION LAYER
            </text>
            <text
              x="236"
              y="146"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {current.aiAction}
            </text>
            <text
              x="236"
              y="161"
              fill="#9DA1AE"
              fontSize="8.5"
              fontFamily="Inter, sans-serif"
            >
              Runs continuously · Zero drift
            </text>

            <rect
              x="226"
              y="184"
              width="150"
              height="62"
              rx="8"
              fill="#111318"
              stroke="#333845"
              strokeWidth="1"
            />
            <text
              x="236"
              y="202"
              fill="#F7F5F0"
              fontSize="8"
              fontWeight="700"
              fontFamily="Montserrat, sans-serif"
              letterSpacing="0.8"
            >
              HUMAN CONTROL
            </text>
            <text
              x="236"
              y="220"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {current.humanRole}
            </text>
            <text
              x="236"
              y="235"
              fill="#9DA1AE"
              fontSize="8.5"
              fontFamily="Inter, sans-serif"
            >
              Approval · Oversight · Strategy
            </text>

            {/* Right Column: Business Outcomes */}
            <text
              x="444"
              y="18"
              fill="#9DA1AE"
              fontSize="9"
              fontWeight="700"
              fontFamily="Montserrat, sans-serif"
              letterSpacing="1.2"
            >
              WHAT CHANGES
            </text>

            {current.outputs.map((outputLabel, index) => {
              const y = index === 0 ? 52 : 160;
              const isPrimary = index === 0;
              return (
                <g key={outputLabel}>
                  <rect
                    x="444"
                    y={y}
                    width="142"
                    height="80"
                    rx="8"
                    fill={isPrimary ? '#E05A2B' : '#F7F5F0'}
                  />
                  <text
                    x="456"
                    y={y + 22}
                    fill={isPrimary ? '#FDEAE2' : '#4A4E5A'}
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="Montserrat, sans-serif"
                    letterSpacing="0.8"
                  >
                    {isPrimary ? 'IMMEDIATE SHIFT' : 'TEAM IMPACT'}
                  </text>
                  <text
                    x="456"
                    y={y + 44}
                    fill={isPrimary ? '#FFFFFF' : '#111318'}
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="Inter, sans-serif"
                  >
                    {outputLabel}
                  </text>
                  <text
                    x="456"
                    y={y + 62}
                    fill={isPrimary ? '#FDEAE2' : '#4A4E5A'}
                    fontSize="9"
                    fontFamily="Inter, sans-serif"
                  >
                    {isPrimary ? 'Automated end to end' : 'Built for human focus'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Outcome Takeaway + Direct Action Footer */}
      <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E2DFD7] bg-[#FFFFFF] px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
        <p className="text-xs leading-relaxed text-[#4A4E5A]">
          <span className="font-semibold text-[#111318]">The shift: </span>
          {current.shiftTakeaway}
        </p>
        <button
          type="button"
          onClick={() => onSelectGoal(current.serviceValue, current.goalDraft)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap font-display text-[11px] font-bold tracking-[0.04em] text-[#E05A2B] uppercase transition-colors duration-150 hover:text-[#111318]"
        >
          <span>Build This Shift</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
