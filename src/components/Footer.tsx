import { useState } from 'react';
import { Globe, Mail, MapPin, X } from 'lucide-react';
import {
  NAV_ITEMS,
  OFFICIAL_LOGO_URL,
  SERVICES,
} from '../data/agencyContent';

interface FooterProps {
  onSelectService: (serviceFormValue: string) => void;
}

type LegalModalType = 'privacy' | 'terms' | null;

export function Footer({ onSelectService }: FooterProps) {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-[#262A34] bg-[#111318] text-[#F7F5F0]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column with Official Framed Logo */}
            <div className="lg:col-span-4">
              <a
                href="#home"
                className="inline-flex items-center gap-4 focus-visible:rounded-lg"
                aria-label="Anvid AI Agency Home"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#F7F5F0] p-1.5">
                  <img
                    src={OFFICIAL_LOGO_URL}
                    alt="Anvid AI Agency official logo"
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-xl font-extrabold tracking-[0.06em] text-[#FFFFFF]">
                    ANVID
                  </span>
                  <span className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#C6C9D2] uppercase">
                    AI Agency
                  </span>
                </span>
              </a>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A6AAB6]">
                Human Intelligence. Artificial Intelligence. Real Business
                Growth. An IITian and NITian-founded technology consultancy
                engineering practical AI automation, workflows, and custom web
                applications.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#C6C9D2]">
                <a
                  href="#contact"
                  aria-label="LinkedIn company profile placeholder"
                  className="rounded-md border border-[#2B303B] px-3 py-1.5 font-medium transition-colors duration-150 hover:border-[#E05A2B] hover:text-[#FFFFFF]"
                >
                  LinkedIn (Profile Placeholder)
                </a>
                <a
                  href="#contact"
                  aria-label="X social profile placeholder"
                  className="rounded-md border border-[#2B303B] px-3 py-1.5 font-medium transition-colors duration-150 hover:border-[#E05A2B] hover:text-[#FFFFFF]"
                >
                  X / Social (Placeholder)
                </a>
              </div>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.formValue)}
                      className="cursor-pointer text-left text-sm text-[#C6C9D2] transition-colors duration-150 hover:text-[#FFFFFF]"
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-[#C6C9D2] transition-colors duration-150 hover:text-[#FFFFFF]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#leadership"
                    className="text-sm text-[#C6C9D2] transition-colors duration-150 hover:text-[#FFFFFF]"
                  >
                    Founding Leadership
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="text-sm text-[#C6C9D2] transition-colors duration-150 hover:text-[#FFFFFF]"
                  >
                    Buyer FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#portfolio"
                    className="text-sm text-[#C6C9D2] transition-colors duration-150 hover:text-[#FFFFFF]"
                  >
                    Project Showcase
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Placeholders */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Contact Details
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#C6C9D2]">
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]"
                    aria-hidden="true"
                  />
                  <div>
                    <a
                      href="mailto:hello@anvidai.agency"
                      className="transition-colors duration-150 hover:text-[#FFFFFF]"
                    >
                      hello@anvidai.agency
                    </a>
                    <p className="text-[11px] text-[#8E93A2]">
                      Editable contact email placeholder
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]"
                    aria-hidden="true"
                  />
                  <div>
                    <span>India · Global Delivery</span>
                    <p className="text-[11px] text-[#8E93A2]">
                      Office address placeholder
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]"
                    aria-hidden="true"
                  />
                  <span>Serving India, US, UK &amp; Worldwide</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#262A34] pt-6 text-xs text-[#9DA1AE] sm:flex-row sm:items-center">
            <p>© {currentYear} Anvid AI Agency. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="cursor-pointer transition-colors duration-150 hover:text-[#FFFFFF]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="cursor-pointer transition-colors duration-150 hover:text-[#FFFFFF]"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Accessible Legal Documentation Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/75 p-4 backdrop-blur-xs"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-6 text-[#111318] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2DFD7] pb-4">
              <div>
                <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[#E05A2B] uppercase">
                  Anvid AI Agency · Legal Notice
                </p>
                <h2
                  id="legal-modal-title"
                  className="mt-1 font-display text-xl font-extrabold text-[#111318]"
                >
                  {legalModal === 'privacy'
                    ? 'Privacy Policy'
                    : 'Terms & Conditions'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2DFD7] text-[#111318] transition-colors duration-150 hover:border-[#111318]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4A4E5A]">
                <p>
                  <strong className="text-[#111318]">
                    1. Information You Provide:
                  </strong>{' '}
                  When you complete the project inquiry form on this website, we
                  collect the business contact details and project overview you
                  choose to enter solely for scoping your requested technology
                  or AI consultation.
                </p>
                <p>
                  <strong className="text-[#111318]">
                    2. Data Storage &amp; Transmission Transparency:
                  </strong>{' '}
                  In preview deployments where no backend endpoint is attached,
                  form data stays inside your browser session and is formatted
                  locally for your convenience. Once connected to Anvid AI
                  Agency&apos;s production database or CRM endpoint, submissions
                  are transmitted over encrypted HTTPS solely to respond to your
                  inquiry.
                </p>
                <p>
                  <strong className="text-[#111318]">
                    3. Confidentiality &amp; Non-Sale Commitment:
                  </strong>{' '}
                  Anvid AI Agency does not sell, rent, or trade prospective
                  client contact details or proprietary project descriptions to
                  third parties.
                </p>
                <p>
                  <strong className="text-[#111318]">
                    4. Updates &amp; Contact:
                  </strong>{' '}
                  To request correction or deletion of inquiry records, contact
                  our team at the official email published on this site.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4A4E5A]">
                <p>
                  <strong className="text-[#111318]">
                    1. Informational &amp; Demonstration Content:
                  </strong>{' '}
                  Descriptions, workflow diagrams, and demonstration concepts
                  presented on this website illustrate Anvid AI Agency&apos;s
                  engineering capabilities and do not constitute a binding
                  commercial guarantee until defined in a signed Statement of
                  Work (SOW).
                </p>
                <p>
                  <strong className="text-[#111318]">
                    2. Project Scoping &amp; Engagements:
                  </strong>{' '}
                  All software development, AI agent engineering, workflow
                  integrations, and consulting engagements are governed by
                  mutually executed master service agreements, deliverables
                  schedules, and confidentiality clauses.
                </p>
                <p>
                  <strong className="text-[#111318]">
                    3. Intellectual Property:
                  </strong>{' '}
                  The Anvid AI Agency brand name, official logo, visual systems,
                  and website copy remain the property of Anvid AI Agency.
                  Client deliverables ownership is specified clearly in each
                  client contract.
                </p>
                <p>
                  <strong className="text-[#111318]">
                    4. Governing Scope:
                  </strong>{' '}
                  Please customize these baseline terms with legal counsel
                  before full commercial deployment across India, US, UK, or
                  other jurisdictions.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-[#E2DFD7] pt-4">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="cursor-pointer rounded-lg bg-[#111318] px-5 py-2.5 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#E05A2B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
