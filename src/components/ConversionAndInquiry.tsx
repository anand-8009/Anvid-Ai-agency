import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  Send,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  COMMUNICATION_METHODS,
  SERVICE_OPTIONS,
} from '../data/agencyContent';
import { BRAND_VISUALS } from '../data/brandVisuals';
import {
  submitProjectInquiry,
  validateProjectInquiry,
  type InquirySubmissionResult,
  type InquiryValidationErrors,
  type ProjectInquiryPayload,
} from '../services/inquiryService';

interface ConversionAndInquiryProps {
  preselectedService: string;
  prefilledGoal?: string;
}

const INITIAL_FORM_STATE: ProjectInquiryPayload = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  country: '',
  businessWebsite: '',
  serviceRequired: SERVICE_OPTIONS[0],
  projectDescription: '',
  approximateBudget: '',
  preferredCommunication: COMMUNICATION_METHODS[0],
};

export function ConversionAndInquiry({
  preselectedService,
  prefilledGoal,
}: ConversionAndInquiryProps) {
  const [formData, setFormData] = useState<ProjectInquiryPayload>({
    ...INITIAL_FORM_STATE,
    serviceRequired: preselectedService || SERVICE_OPTIONS[0],
    projectDescription: prefilledGoal || '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<InquirySubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedService || prefilledGoal) {
      setFormData((prev) => ({
        ...prev,
        serviceRequired: preselectedService || prev.serviceRequired,
        projectDescription: prefilledGoal ? prefilledGoal : prev.projectDescription,
      }));
      setSubmissionResult(null);
    }
  }, [preselectedService, prefilledGoal]);

  const handleFieldChange = (
    field: keyof ProjectInquiryPayload,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleFocusForm = () => {
    const formEl = document.getElementById('project-inquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateProjectInquiry(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const result = await submitProjectInquiry(formData);
      setSubmissionResult(result);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!submissionResult) return;
    try {
      await navigator.clipboard.writeText(submissionResult.formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleEditOrReset = (resetAll: boolean) => {
    setSubmissionResult(null);
    setCopied(false);
    if (resetAll) {
      setFormData({
        ...INITIAL_FORM_STATE,
        serviceRequired: SERVICE_OPTIONS[0],
      });
      setErrors({});
    }
  };

  const inputBaseClass =
    'mt-1.5 block w-full rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#4A4E5A]/60 transition-colors duration-150 focus:border-[#111318] focus:outline-none';

  return (
    <section id="contact" aria-labelledby="conversion-heading">
      {/* Section K: Sculpted Atmospheric Final Conversion Banner */}
      <div className="bg-gradient-to-b from-[#F4F1E9] via-[#F5F2EB] to-[#F7F5F0] px-2 pt-4 sm:px-4 lg:px-6">
        <div className="bg-obsidian-conversion relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] py-20 text-[#F7F5F0] shadow-[0_32px_70px_-30px_rgba(17,19,24,0.55)] sm:rounded-[2.75rem]">
          {/* Subtle Architectural Backdrop Blend */}
          <img
            src={BRAND_VISUALS.heroArchitecture.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-[0.14] mix-blend-luminosity"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111318] via-[#111318]/90 to-[#111318]/65"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-4 flex items-center gap-2.5">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M12 2L2 22H8.5L12 14.5Z" fill="#E05A2B" />
                    <path d="M12 2L22 22H15.5L12 14.5Z" fill="#F7F5F0" />
                  </svg>
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                    Ready for What Changes Next?
                  </span>
                </div>

                <h2
                  id="conversion-heading"
                  className="font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
                >
                  Need a Website, App, AI, Marketing, or Automation?
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C6C9D2] sm:text-base">
                  Tell us what you want to build or improve. We&apos;ll hop on a
                  free call, map out the simplest path forward, and share a
                  clear private quote.
                </p>
              </div>

              <div className="flex lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={handleFocusForm}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#E05A2B] px-7 py-4 font-display text-sm font-bold text-[#FFFFFF] shadow-[0_14px_32px_-10px_rgba(224,90,43,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C44A20]"
                >
                  <span>Start Your Project</span>
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section L: Lead Generation Project Inquiry Form */}
      <div
        id="project-inquiry-form"
        className="bg-gradient-to-b from-[#F7F5F0] via-[#F5F2EA] to-[#EAE5DC] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Consultation Context Column */}
            <div className="lg:col-span-4">
              <p className="font-display text-xs font-bold tracking-[0.14em] text-[#E05A2B] uppercase">
                Free Consultation
              </p>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#111318] sm:text-3xl">
                Tell Us What You Want to Build
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4E5A]">
                Pick the service you need and share a short note about your
                business. You&apos;ll hear directly from our team—not a generic
                sales script.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#E2DFD7] pt-6">
                <div>
                  <p className="font-display text-xs font-extrabold tracking-[0.06em] text-[#111318] uppercase">
                    01 · Free 20-Minute Call
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A4E5A]">
                    We listen to your goals and suggest the simplest, highest-ROI
                    starting point.
                  </p>
                </div>
                <div>
                  <p className="font-display text-xs font-extrabold tracking-[0.06em] text-[#111318] uppercase">
                    02 · Clear Plan &amp; Private Quote
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A4E5A]">
                    Get an honest timeline and custom quote with zero obligation
                    or hidden extras.
                  </p>
                </div>
                <div>
                  <p className="font-display text-xs font-extrabold tracking-[0.06em] text-[#111318] uppercase">
                    03 · India &amp; Global Friendly
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A4E5A]">
                    Flexible calls across India (IST), UK (GMT/BST), US (ET/PT),
                    and international time zones.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Inquiry Card */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-6 shadow-[0_24px_60px_-28px_rgba(17,19,24,0.16)] sm:p-8 lg:p-10">
                {submissionResult ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="space-y-6"
                  >
                    <div className="flex items-start gap-3.5">
                      {submissionResult.status === 'delivered' ? (
                        <CheckCircle2
                          className="mt-0.5 h-6 w-6 shrink-0 text-[#111318]"
                          aria-hidden="true"
                        />
                      ) : submissionResult.status === 'error' ? (
                        <AlertCircle
                          className="mt-0.5 h-6 w-6 shrink-0 text-[#E05A2B]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Info
                          className="mt-0.5 h-6 w-6 shrink-0 text-[#E05A2B]"
                          aria-hidden="true"
                        />
                      )}

                      <div>
                        <p className="font-display text-xs font-bold tracking-[0.12em] text-[#E05A2B] uppercase tabular-nums">
                          Reference · {submissionResult.referenceId}
                        </p>
                        <h4 className="mt-1 font-display text-xl font-extrabold text-[#111318]">
                          {submissionResult.status === 'delivered'
                            ? 'Project Inquiry Received'
                            : submissionResult.status === 'error'
                              ? 'Endpoint Unavailable — Brief Ready Below'
                              : 'Project Brief Validated & Ready'}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A4E5A]">
                          {submissionResult.message}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#E2DFD7] bg-[#F7F5F0] p-4 sm:p-5">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-display text-[11px] font-bold tracking-[0.1em] text-[#4A4E5A] uppercase">
                          Formatted Project Inquiry Brief
                        </span>
                        <span className="text-[11px] text-[#4A4E5A]">
                          {submissionResult.submittedAt}
                        </span>
                      </div>
                      <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#111318]">
                        {submissionResult.formattedBrief}
                      </pre>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#111318] px-4 py-2.5 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#E05A2B]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Brief Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Copy Project Brief</span>
                          </>
                        )}
                      </button>

                      <a
                        href={submissionResult.mailtoHref}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#111318] bg-[#FFFFFF] px-4 py-2.5 font-display text-xs font-bold tracking-[0.04em] text-[#111318] uppercase transition-colors duration-150 hover:bg-[#F7F5F0]"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleEditOrReset(false)}
                        className="cursor-pointer px-3 py-2 text-xs font-semibold text-[#4A4E5A] underline underline-offset-4 hover:text-[#111318]"
                      >
                        Edit Details
                      </button>

                      <button
                        type="button"
                        onClick={() => handleEditOrReset(true)}
                        className="cursor-pointer px-3 py-2 text-xs font-semibold text-[#4A4E5A] underline underline-offset-4 hover:text-[#111318]"
                      >
                        Start New Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {Object.keys(errors).length > 0 && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-xl border border-[#E05A2B]/40 bg-[#E05A2B]/5 p-4 text-xs text-[#111318]"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]"
                          aria-hidden="true"
                        />
                        <p>
                          Please review the highlighted fields below before
                          continuing.
                        </p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* 1. Full Name */}
                      <div>
                        <label
                          htmlFor="inquiry-full-name"
                          className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                        >
                          Full Name <span className="text-[#E05A2B]">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="inquiry-full-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            handleFieldChange('fullName', e.target.value)
                          }
                          placeholder="e.g., Arjun Mehta"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'error-full-name' : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.fullName
                              ? 'border-[#E05A2B]'
                              : 'border-[#E2DFD7]'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="error-full-name"
                            className="mt-1 text-xs text-[#E05A2B]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* 2. Business Email */}
                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                        >
                          Business Email{' '}
                          <span className="text-[#E05A2B]">*</span>
                        </label>
                        <input
                          id="inquiry-email"
                          name="businessEmail"
                          type="email"
                          autoComplete="email"
                          required
                          value={formData.businessEmail}
                          onChange={(e) =>
                            handleFieldChange('businessEmail', e.target.value)
                          }
                          placeholder="name@company.com"
                          aria-invalid={Boolean(errors.businessEmail)}
                          aria-describedby={
                            errors.businessEmail ? 'error-email' : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.businessEmail
                              ? 'border-[#E05A2B]'
                              : 'border-[#E2DFD7]'
                          }`}
                        />
                        {errors.businessEmail && (
                          <p
                            id="error-email"
                            className="mt-1 text-xs text-[#E05A2B]"
                          >
                            {errors.businessEmail}
                          </p>
                        )}
                      </div>

                      {/* 3. Company Name */}
                      <div>
                        <label
                          htmlFor="inquiry-company"
                          className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                        >
                          Company Name <span className="text-[#E05A2B]">*</span>
                        </label>
                        <input
                          id="inquiry-company"
                          name="companyName"
                          type="text"
                          autoComplete="organization"
                          required
                          value={formData.companyName}
                          onChange={(e) =>
                            handleFieldChange('companyName', e.target.value)
                          }
                          placeholder="Your business or organization"
                          aria-invalid={Boolean(errors.companyName)}
                          aria-describedby={
                            errors.companyName ? 'error-company' : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.companyName
                              ? 'border-[#E05A2B]'
                              : 'border-[#E2DFD7]'
                          }`}
                        />
                        {errors.companyName && (
                          <p
                            id="error-company"
                            className="mt-1 text-xs text-[#E05A2B]"
                          >
                            {errors.companyName}
                          </p>
                        )}
                      </div>

                      {/* 4. Country */}
                      <div>
                        <label
                          htmlFor="inquiry-country"
                          className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                        >
                          Country <span className="text-[#E05A2B]">*</span>
                        </label>
                        <input
                          id="inquiry-country"
                          name="country"
                          type="text"
                          autoComplete="country-name"
                          required
                          value={formData.country}
                          onChange={(e) =>
                            handleFieldChange('country', e.target.value)
                          }
                          placeholder="e.g., India, United States, United Kingdom"
                          aria-invalid={Boolean(errors.country)}
                          aria-describedby={
                            errors.country ? 'error-country' : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.country
                              ? 'border-[#E05A2B]'
                              : 'border-[#E2DFD7]'
                          }`}
                        />
                        {errors.country && (
                          <p
                            id="error-country"
                            className="mt-1 text-xs text-[#E05A2B]"
                          >
                            {errors.country}
                          </p>
                        )}
                      </div>

                      {/* 5. Business Website (Optional) */}
                      <div>
                        <label
                          htmlFor="inquiry-website"
                          className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                        >
                          Business Website{' '}
                          <span className="font-normal text-[#4A4E5A] normal-case">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="inquiry-website"
                          name="businessWebsite"
                          type="url"
                          value={formData.businessWebsite}
                          onChange={(e) =>
                            handleFieldChange('businessWebsite', e.target.value)
                          }
                          placeholder="https://yourcompany.com"
                          aria-invalid={Boolean(errors.businessWebsite)}
                          aria-describedby={
                            errors.businessWebsite ? 'error-website' : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.businessWebsite
                              ? 'border-[#E05A2B]'
                              : 'border-[#E2DFD7]'
                          }`}
                        />
                        {errors.businessWebsite && (
                          <p
                            id="error-website"
                            className="mt-1 text-xs text-[#E05A2B]"
                          >
                            {errors.businessWebsite}
                          </p>
                        )}
                      </div>

                      {/* 6. Service Required */}
                      <div>
                        <label
                          htmlFor="inquiry-service"
                          className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                        >
                          Service Required{' '}
                          <span className="text-[#E05A2B]">*</span>
                        </label>
                        <select
                          id="inquiry-service"
                          name="serviceRequired"
                          required
                          value={formData.serviceRequired}
                          onChange={(e) =>
                            handleFieldChange('serviceRequired', e.target.value)
                          }
                          aria-invalid={Boolean(errors.serviceRequired)}
                          aria-describedby={
                            errors.serviceRequired ? 'error-service' : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.serviceRequired
                              ? 'border-[#E05A2B]'
                              : 'border-[#E2DFD7]'
                          }`}
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.serviceRequired && (
                          <p
                            id="error-service"
                            className="mt-1 text-xs text-[#E05A2B]"
                          >
                            {errors.serviceRequired}
                          </p>
                        )}
                      </div>

                      {/* 8. Approximate Project Budget */}
                      <div>
                        <label
                          htmlFor="inquiry-budget"
                          className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                        >
                          Approximate Project Budget{' '}
                          <span className="text-[#E05A2B]">*</span>
                        </label>
                        <select
                          id="inquiry-budget"
                          name="approximateBudget"
                          required
                          value={formData.approximateBudget}
                          onChange={(e) =>
                            handleFieldChange(
                              'approximateBudget',
                              e.target.value
                            )
                          }
                          aria-invalid={Boolean(errors.approximateBudget)}
                          aria-describedby={
                            errors.approximateBudget
                              ? 'error-budget'
                              : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.approximateBudget
                              ? 'border-[#E05A2B]'
                              : 'border-[#E2DFD7]'
                          }`}
                        >
                          <option value="">Select budget range</option>
                          {BUDGET_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.approximateBudget && (
                          <p
                            id="error-budget"
                            className="mt-1 text-xs text-[#E05A2B]"
                          >
                            {errors.approximateBudget}
                          </p>
                        )}
                      </div>

                      {/* 9. Preferred Communication Method */}
                      <div>
                        <label
                          htmlFor="inquiry-communication"
                          className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                        >
                          Preferred Communication Method{' '}
                          <span className="text-[#E05A2B]">*</span>
                        </label>
                        <select
                          id="inquiry-communication"
                          name="preferredCommunication"
                          required
                          value={formData.preferredCommunication}
                          onChange={(e) =>
                            handleFieldChange(
                              'preferredCommunication',
                              e.target.value
                            )
                          }
                          aria-invalid={Boolean(errors.preferredCommunication)}
                          aria-describedby={
                            errors.preferredCommunication
                              ? 'error-communication'
                              : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.preferredCommunication
                              ? 'border-[#E05A2B]'
                              : 'border-[#E2DFD7]'
                          }`}
                        >
                          {COMMUNICATION_METHODS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.preferredCommunication && (
                          <p
                            id="error-communication"
                            className="mt-1 text-xs text-[#E05A2B]"
                          >
                            {errors.preferredCommunication}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 7. Project Description */}
                    <div>
                      <label
                        htmlFor="inquiry-description"
                        className="block text-xs font-semibold tracking-[0.04em] text-[#111318] uppercase"
                      >
                        Project Description{' '}
                        <span className="text-[#E05A2B]">*</span>
                      </label>
                      <textarea
                        id="inquiry-description"
                        name="projectDescription"
                        rows={4}
                        required
                        value={formData.projectDescription}
                        onChange={(e) =>
                          handleFieldChange(
                            'projectDescription',
                            e.target.value
                          )
                        }
                        placeholder="Briefly describe the workflow you want to automate, the application you want to build, or the business problem you are solving..."
                        aria-invalid={Boolean(errors.projectDescription)}
                        aria-describedby={
                          errors.projectDescription
                            ? 'error-description'
                            : undefined
                        }
                        className={`${inputBaseClass} resize-y ${
                          errors.projectDescription
                            ? 'border-[#E05A2B]'
                            : 'border-[#E2DFD7]'
                        }`}
                      />
                      {errors.projectDescription && (
                        <p
                          id="error-description"
                          className="mt-1 text-xs text-[#E05A2B]"
                        >
                          {errors.projectDescription}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E2DFD7] pt-5 sm:flex-row sm:items-center">
                      <p className="max-w-md text-xs leading-relaxed text-[#4A4E5A]">
                        Backend-ready form: validates your inquiry immediately
                        and prepares a structured project brief (or posts
                        directly once a backend endpoint is configured).
                      </p>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#E05A2B] px-6 py-3.5 font-display text-xs font-bold tracking-[0.04em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#C44A20] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {isSubmitting
                            ? 'Validating Brief...'
                            : 'Submit Project Inquiry'}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
