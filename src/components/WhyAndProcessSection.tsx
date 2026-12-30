import {
  HOW_WE_WORK_STEPS,
  OFFICIAL_LOGO_URL,
  WHY_CHOOSE_ANVID,
} from '../data/agencyContent';

export function WhyAndProcessSection() {
  return (
    <>
      {/* Section G & About Us: Why Choose Anvid */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-[#E2DFD7] bg-[#F7F5F0] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                About Us · Why Choose Anvid
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
              >
                Built Around Outcomes—Never AI for Its Own Sake
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
                Anvid AI Agency was founded by IITians and NITians around a
                simple conviction: businesses do not buy algorithms, dashboards,
                or buzzwords—they buy faster execution, cleaner operations, and
                predictable growth.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
                We combine human analytical judgment with disciplined software
                engineering so every AI agent, integration, or web platform
                delivers reliable everyday change across India, the US, the UK,
                and global markets.
              </p>
            </div>

            {/* Official Brand Mark Showcase Card (aligned with official Brand Style Guide) */}
            <div className="lg:col-span-5">
              <div className="flex flex-col items-center gap-6 rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-7 sm:flex-row">
                <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-xl border border-[#E2DFD7] bg-[#F7F5F0] p-3">
                  <img
                    src={OFFICIAL_LOGO_URL}
                    alt="Anvid AI Agency brand emblem"
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.12em] text-[#E05A2B] uppercase">
                    Our Philosophy
                  </p>
                  <p className="mt-2 font-display text-base font-bold leading-snug text-[#111318]">
                    Human Intelligence. Artificial Intelligence. Real Business
                    Growth.
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#4A4E5A]">
                    IIT &amp; NIT Founding Team · Practical AI &amp; Software
                    Engineering
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Pillars in Crisp Architectural Hairline Grid */}
          <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#E2DFD7] gap-px md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ANVID.map((pillar) => (
              <article key={pillar.number} className="bg-[#FFFFFF] p-7">
                <span className="font-display text-sm font-extrabold tracking-[0.06em] text-[#E05A2B] tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight text-[#111318]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4E5A]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section H: How We Work (4-Step Visual Process) */}
      <section
        id="how-we-work"
        aria-labelledby="process-heading"
        className="border-t border-[#E2DFD7] bg-[#FFFFFF] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                How We Work
              </p>
              <h2
                id="process-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
              >
                From Operational Friction to Live System in Four Clear Steps
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
                Every phase produces a concrete business shift—keeping scope,
                timelines, and technical trade-offs transparent from day one.
              </p>
            </div>
          </div>

          <div className="relative mt-14">
            {/* Horizontal architectural connector line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-8 left-8 hidden h-px bg-[#E2DFD7] lg:block"
            />

            <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {HOW_WE_WORK_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="relative flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#F7F5F0] p-6"
                >
                  <div>
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#111318] font-display text-sm font-extrabold text-[#FFFFFF] tabular-nums">
                        {item.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 bg-[#E05A2B]"
                      />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-extrabold tracking-tight text-[#111318]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#111318]">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#E2DFD7] pt-4">
                      {item.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#4A4E5A]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E05A2B]"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 rounded-xl border border-[#E2DFD7] bg-[#FFFFFF] p-3.5">
                    <p className="font-display text-[10px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase">
                      What Changes Here
                    </p>
                    <p className="mt-1 text-xs font-medium leading-snug text-[#111318]">
                      {item.clientShift}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
