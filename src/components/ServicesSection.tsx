import {
  AppWindow,
  ArrowUpRight,
  Compass,
  Cpu,
  GitMerge,
  Layers,
} from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/agencyContent';

interface ServicesSectionProps {
  onSelectService: (serviceFormValue: string, goalSummary?: string) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Layers> = {
  'ai-agents': Layers,
  'intelligent-workflows': GitMerge,
  'web-development': AppWindow,
  'digital-marketing': Compass,
  'custom-ai': Cpu,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F7F5F0] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
              Services Built Around Outcomes
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl"
            >
              The Business Transformations We Engineer
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4A4E5A] sm:text-base">
              Technology is only the vehicle. Every engagement starts with what
              needs to change inside your revenue, speed, or operations—then we
              build the exact system that delivers it.
            </p>
          </div>
        </div>

        {/* Asymmetric 6-column bento grid: 2 marquee cards on row 1, 3 focused cards on row 2 */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id];
            const colSpanClass =
              index < 2
                ? 'lg:col-span-3'
                : index === 4
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'lg:col-span-2';

            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-7 transition-colors duration-150 hover:border-[#111318]/45 ${colSpanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-[11px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase tabular-nums">
                      {service.number} · {service.title}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#F7F5F0] text-[#111318]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Lead with the Transformation Headline */}
                  <h3 className="mt-4 font-display text-xl font-extrabold leading-snug tracking-tight text-[#111318]">
                    {service.transformationHeadline}
                  </h3>

                  {/* Before vs After Shift Box */}
                  <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-xl border border-[#E2DFD7] bg-[#F7F5F0] p-4">
                    <div>
                      <p className="font-display text-[10px] font-bold tracking-[0.1em] text-[#4A4E5A] uppercase">
                        Before
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4A4E5A]">
                        {service.beforeReality}
                      </p>
                    </div>
                    <div className="border-t border-[#E2DFD7] pt-2.5">
                      <p className="font-display text-[10px] font-bold tracking-[0.1em] text-[#E05A2B] uppercase">
                        After Anvid
                      </p>
                      <p className="mt-0.5 text-xs font-medium leading-relaxed text-[#111318]">
                        {service.afterReality}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#E2DFD7] pt-5">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#111318]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E05A2B]"
                        />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#E2DFD7] pt-5">
                  <p className="text-xs leading-relaxed text-[#4A4E5A]">
                    <span className="font-semibold text-[#111318]">
                      Commercial impact:{' '}
                    </span>
                    {service.businessBenefit}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(
                        service.formValue,
                        `Interested in ${service.title}: ${service.transformationHeadline}`
                      )
                    }
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#111318] bg-[#FFFFFF] px-4 py-2 font-display text-xs font-bold tracking-[0.04em] text-[#111318] uppercase transition-colors duration-150 hover:border-[#E05A2B] hover:bg-[#E05A2B] hover:text-[#FFFFFF]"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
