import { ArrowUpRight, Check, Lock } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/engagementAndFaq';

interface EngagementModelsSectionProps {
  onSelectEngagement: (serviceValue: string, goalSummary: string) => void;
}

export function EngagementModelsSection({
  onSelectEngagement,
}: EngagementModelsSectionProps) {
  return (
    <section
      id="engagements"
      aria-labelledby="engagements-heading"
      className="border-t border-[#E2DFD7] bg-[#F7F5F0] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
              Engagement Structure
            </p>
            <h2
              id="engagements-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
            >
              Three Clear Ways to Work With Anvid
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
              Choose the partnership rhythm that fits your current stage. Every
              proposal is scoped privately after discovery—so you only pay for
              the exact transformation your business needs.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model) => {
            const isFeatured = Boolean(model.featured);
            return (
              <article
                key={model.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  isFeatured
                    ? 'border-[#111318] bg-[#111318] text-[#F7F5F0]'
                    : 'border-[#E2DFD7] bg-[#FFFFFF] text-[#111318]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b pb-4 border-current/15">
                    <span className="font-display text-xs font-extrabold tracking-[0.1em] text-[#E05A2B] uppercase tabular-nums">
                      Model {model.number}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isFeatured ? 'text-[#C6C9D2]' : 'text-[#4A4E5A]'
                      }`}
                    >
                      {model.cadence}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display text-2xl font-extrabold tracking-tight ${
                      isFeatured ? 'text-[#FFFFFF]' : 'text-[#111318]'
                    }`}
                  >
                    {model.name}
                  </h3>

                  <p
                    className={`mt-2 text-sm font-medium ${
                      isFeatured ? 'text-[#E05A2B]' : 'text-[#E05A2B]'
                    }`}
                  >
                    {model.tagline}
                  </p>

                  <div
                    className={`mt-5 rounded-xl border p-4 ${
                      isFeatured
                        ? 'border-[#2B303B] bg-[#1B1E26]'
                        : 'border-[#E2DFD7] bg-[#F7F5F0]'
                    }`}
                  >
                    <p
                      className={`font-display text-[10px] font-bold tracking-[0.1em] uppercase ${
                        isFeatured ? 'text-[#9DA1AE]' : 'text-[#4A4E5A]'
                      }`}
                    >
                      What Changes Upon Completion
                    </p>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        isFeatured ? 'text-[#FFFFFF]' : 'text-[#111318]'
                      }`}
                    >
                      {model.transformationOutcome}
                    </p>
                  </div>

                  <p
                    className={`mt-5 text-xs leading-relaxed ${
                      isFeatured ? 'text-[#C6C9D2]' : 'text-[#4A4E5A]'
                    }`}
                  >
                    <strong
                      className={`font-semibold ${
                        isFeatured ? 'text-[#FFFFFF]' : 'text-[#111318]'
                      }`}
                    >
                      Best fit:{' '}
                    </strong>
                    {model.idealFor}
                  </p>

                  <ul
                    className={`mt-5 space-y-2.5 border-t pt-5 ${
                      isFeatured ? 'border-[#262A34]' : 'border-[#E2DFD7]'
                    }`}
                  >
                    {model.included.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-xs leading-relaxed ${
                          isFeatured ? 'text-[#F7F5F0]' : 'text-[#111318]'
                        }`}
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E05A2B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-7 border-t pt-5 ${
                    isFeatured ? 'border-[#262A34]' : 'border-[#E2DFD7]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs">
                    <Lock
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isFeatured ? 'text-[#9DA1AE]' : 'text-[#4A4E5A]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-medium ${
                        isFeatured ? 'text-[#C6C9D2]' : 'text-[#4A4E5A]'
                      }`}
                    >
                      {model.pricingNote}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectEngagement(model.serviceValue, model.goalSummary)
                    }
                    className={`mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 font-display text-xs font-bold tracking-[0.04em] uppercase transition-colors duration-150 ${
                      isFeatured
                        ? 'bg-[#E05A2B] text-[#FFFFFF] hover:bg-[#C44A20]'
                        : 'bg-[#111318] text-[#FFFFFF] hover:bg-[#E05A2B]'
                    }`}
                  >
                    <span>{model.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Private-Pricing Reassurance Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E2DFD7] bg-[#FFFFFF] px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xs font-extrabold tracking-[0.04em] text-[#111318] uppercase">
              Not sure whether you need a sprint or a full build?
            </p>
            <p className="mt-1 text-xs text-[#4A4E5A]">
              Book a free discovery call—we will audit your workflow, recommend
              the leanest path, and share a private scope proposal with zero
              obligation.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onSelectEngagement(
                'Multiple Services / Technical Consultation',
                'Looking for a free discovery consultation to identify the right engagement model and receive a private scope proposal.'
              )
            }
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#111318] px-4 py-2.5 font-display text-xs font-bold tracking-[0.04em] text-[#111318] uppercase transition-colors duration-150 hover:bg-[#111318] hover:text-[#FFFFFF]"
          >
            <span>Request Private Scope</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
