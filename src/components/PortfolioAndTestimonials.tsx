import { ArrowUpRight } from 'lucide-react';
import { DEMO_PROJECTS, TESTIMONIAL_SLOTS } from '../data/agencyContent';

interface PortfolioAndTestimonialsProps {
  onStartProject: () => void;
}

export function PortfolioAndTestimonials({
  onStartProject,
}: PortfolioAndTestimonialsProps) {
  return (
    <>
      {/* Section I: Portfolio / Project Showcase (Clearly Labelled Demonstration Concepts) */}
      <section
        id="portfolio"
        aria-labelledby="portfolio-heading"
        className="border-t border-[#E2DFD7] bg-[#F7F5F0] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Project Showcase · Demonstration Architectures
              </p>
              <h2
                id="portfolio-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
              >
                Reference Systems Designed for Real Operations
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#4A4E5A]">
                The showcases below are clearly labelled{' '}
                <strong className="font-semibold text-[#111318]">
                  demonstration projects
                </strong>{' '}
                illustrating our engineering approach. Verified client case
                studies and audited metrics will be published as client
                engagements are cleared for disclosure.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {DEMO_PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#E2DFD7] pb-4">
                    <span className="font-display text-[11px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase">
                      {project.classification}
                    </span>
                    <span className="font-display text-xs font-bold text-[#4A4E5A] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-[#4A4E5A]">
                    {project.sector}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold leading-snug tracking-tight text-[#111318]">
                    {project.title}
                  </h3>

                  <p className="mt-3 rounded-lg border border-[#E2DFD7] bg-[#F7F5F0] px-3 py-2 text-xs font-semibold text-[#111318]">
                    {project.transformationFocus}
                  </p>

                  <dl className="mt-5 space-y-4 text-xs leading-relaxed">
                    <div>
                      <dt className="font-display text-[10px] font-bold tracking-[0.1em] text-[#111318] uppercase">
                        Project Overview
                      </dt>
                      <dd className="mt-1 text-[#4A4E5A]">{project.overview}</dd>
                    </div>

                    <div>
                      <dt className="font-display text-[10px] font-bold tracking-[0.1em] text-[#111318] uppercase">
                        Business Problem
                      </dt>
                      <dd className="mt-1 text-[#4A4E5A]">
                        {project.businessProblem}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-display text-[10px] font-bold tracking-[0.1em] text-[#111318] uppercase">
                        Solution Implemented
                      </dt>
                      <dd className="mt-1 text-[#4A4E5A]">
                        {project.solutionImplemented}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-display text-[10px] font-bold tracking-[0.1em] text-[#111318] uppercase">
                        Technology Used
                      </dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E2DFD7] bg-[#F7F5F0] px-2 py-0.5 text-[11px] font-medium text-[#111318]"
                          >
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 rounded-xl border border-[#E2DFD7] bg-[#F7F5F0] p-4">
                  <p className="font-display text-[10px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase">
                    Results &amp; Verification Status
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A4E5A]">
                    {project.resultsStatus}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section J: Testimonials (Honest Editable Structure — Zero Fabricated Quotes) */}
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="border-t border-[#E2DFD7] bg-[#FFFFFF] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Client Testimonials
              </p>
              <h2
                id="testimonials-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
              >
                Verified Client Feedback — Built on Transparency
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#4A4E5A]">
                We publish only genuine, attributable client testimonials. These
                structured review slots are ready to be updated directly once
                approved client feedback is collected.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIAL_SLOTS.map((slot, index) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-[#C9C5BB] bg-[#F7F5F0]/70 p-6"
              >
                <div>
                  <p className="font-display text-[11px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase tabular-nums">
                    Slot 0{index + 1} · {slot.engagementTrack}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A4E5A]">
                    {slot.placeholderNote}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E2DFD7] pt-4">
                  <p className="font-display text-xs font-bold text-[#111318]">
                    {slot.targetProfile}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4A4E5A]">
                    Client Name · Role · Company (Editable Slot)
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E2DFD7] bg-[#F7F5F0] px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm text-[#4A4E5A]">
              Prefer to evaluate our capabilities directly through a technical
              architecture conversation?
            </p>
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-display text-xs font-bold tracking-[0.04em] text-[#111318] uppercase transition-colors duration-150 hover:text-[#E05A2B]"
            >
              <span>Request a Technical Discovery Call</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
