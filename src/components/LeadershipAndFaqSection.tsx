import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { BUYER_FAQS, LEADERSHIP_PROFILES } from '../data/engagementAndFaq';

interface LeadershipAndFaqSectionProps {
  onAskQuestion: () => void;
}

export function LeadershipAndFaqSection({
  onAskQuestion,
}: LeadershipAndFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(BUYER_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* IIT & NIT Founding Leadership Structure */}
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="border-t border-[#E2DFD7] bg-[#F7F5F0] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Founding Leadership · IIT &amp; NIT Roots
              </p>
              <h2
                id="leadership-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
              >
                Senior Engineers on Every Discovery Call and Every Build
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#4A4E5A]">
                You speak directly with the IITian and NITian leadership
                architecting your systems. Founder names, headshots, and
                LinkedIn links can be slotted directly into these verified
                profile cards without altering layout structure.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEADERSHIP_PROFILES.map((profile) => (
              <article
                key={profile.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#E2DFD7] pb-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#111318] font-display text-sm font-extrabold tracking-[0.06em] text-[#FFFFFF]">
                      {profile.monogram}
                    </div>
                    <div className="text-right">
                      <p className="font-display text-[11px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase">
                        {profile.credential}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#4A4E5A]">
                        {profile.editableNameSlot}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-[#111318]">
                    {profile.roleTitle}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4E5A]">
                    {profile.focusSummary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#E2DFD7] pt-5">
                  {profile.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs font-medium text-[#111318]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E05A2B]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer Objection-Handling FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-[#E2DFD7] bg-[#FFFFFF] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Intro Column */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                  Buyer FAQ
                </p>
                <h2
                  id="faq-heading"
                  className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
                >
                  Straight Answers Before You Book a Call
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#4A4E5A]">
                  Clear answers on private scoping, AI reliability, data
                  security, IP ownership, and working across international time
                  zones.
                </p>

                <button
                  type="button"
                  onClick={onAskQuestion}
                  className="mt-7 inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#111318] px-5 py-3 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#E05A2B]"
                >
                  <span>Ask a Specific Question</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Accessible Accordion */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#E2DFD7] overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF]">
                {BUYER_FAQS.map((item, idx) => {
                  const isOpen = openFaqId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  return (
                    <div key={item.id}>
                      <h3>
                        <button
                          type="button"
                          onClick={() => toggleFaq(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-[#F7F5F0]/70"
                        >
                          <span className="flex items-baseline gap-3.5">
                            <span className="font-display text-xs font-extrabold text-[#E05A2B] tabular-nums">
                              0{idx + 1}
                            </span>
                            <span className="font-display text-sm font-bold text-[#111318] sm:text-base">
                              {item.question}
                            </span>
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#4A4E5A] transition-transform duration-150 ${
                              isOpen ? 'rotate-180 text-[#E05A2B]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      {isOpen && (
                        <div
                          id={panelId}
                          className="border-t border-[#E2DFD7]/70 bg-[#F7F5F0]/50 px-6 pt-4 pb-6 sm:pl-14"
                        >
                          <p className="text-sm leading-relaxed text-[#4A4E5A]">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
