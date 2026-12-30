import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { OFFICIAL_LOGO_URL, SIMPLE_FAQS } from '../data/agencyContent';
import { BRAND_VISUALS } from '../data/brandVisuals';
import { Reveal } from './Reveal';

interface LeadershipAndFaqSectionProps {
  onAskQuestion: () => void;
}

export function LeadershipAndFaqSection({
  onAskQuestion,
}: LeadershipAndFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(SIMPLE_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Clean About Us & IIT/NIT Founding Team Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-sand-to-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                About Anvid AI Agency
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
              >
                An IIT &amp; NIT-Founded Team Focused on Practical Business Growth
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
                We started Anvid AI Agency with one straightforward goal: give
                growing businesses a single reliable team for modern websites,
                apps, practical AI, social media marketing, and everyday
                automation.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
                You work directly with the engineers and strategists building
                your project—never handed off to confusing layers or generic
                templates. We serve businesses across India, the US, the UK, and
                global markets with honest communication and zero inflated
                claims.
              </p>

              {/* Official Brand Mark Lockup */}
              <div className="mt-7 flex items-center gap-5 rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-5 shadow-[0_12px_30px_-18px_rgba(17,19,24,0.1)]">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[#E2DFD7] bg-[#F7F5F0] p-2">
                  <img
                    src={OFFICIAL_LOGO_URL}
                    alt="Anvid AI Agency official logo"
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
                <div>
                  <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[#E05A2B] uppercase">
                    Our Promise
                  </p>
                  <p className="mt-1 font-display text-sm font-bold leading-snug text-[#111318] sm:text-base">
                    Human Intelligence. Artificial Intelligence. Real Business
                    Growth.
                  </p>
                  <p className="mt-1 text-xs text-[#4A4E5A]">
                    Direct IIT &amp; NIT leadership · Built cleanly for long-term
                    reliability
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Editorial Consultancy Studio Photography */}
            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#111318] shadow-[0_28px_56px_-26px_rgba(17,19,24,0.28)]">
                <img
                  src={BRAND_VISUALS.studioTeam.src}
                  alt={BRAND_VISUALS.studioTeam.alt}
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/85 via-[#111318]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-display text-[10px] font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                    Direct Engineering &amp; Growth Collaboration
                  </p>
                  <p className="mt-1 max-w-md font-display text-base font-bold text-[#FFFFFF]">
                    Real builders, plain-English updates, and systems made to
                    last.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Compact 5-Question Plain-English FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-white-to-sand py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                  Quick Answers
                </p>
                <h2
                  id="faq-heading"
                  className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
                >
                  Common Questions
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#4A4E5A]">
                  Have a specific project in mind? Reach out below and get a
                  direct answer from our team.
                </p>

                <button
                  type="button"
                  onClick={onAskQuestion}
                  className="mt-7 inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#111318] px-5 py-3 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#E05A2B]"
                >
                  <span>Ask Us Directly</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#E2DFD7] overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] shadow-[0_14px_36px_-22px_rgba(17,19,24,0.12)]">
                {SIMPLE_FAQS.map((item, idx) => {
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
