export interface ProjectInquiryPayload {
  fullName: string;
  businessEmail: string;
  companyName: string;
  country: string;
  businessWebsite: string;
  serviceRequired: string;
  projectDescription: string;
  approximateBudget: string;
  preferredCommunication: string;
}

export type InquiryValidationErrors = Partial<
  Record<keyof ProjectInquiryPayload, string>
>;

export interface InquirySubmissionResult {
  status: 'delivered' | 'prepared' | 'error';
  referenceId: string;
  submittedAt: string;
  endpointConfigured: boolean;
  formattedBrief: string;
  mailtoHref: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEBSITE_PATTERN =
  /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;

export function validateProjectInquiry(
  data: ProjectInquiryPayload
): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!data.businessEmail.trim()) {
    errors.businessEmail = 'Please enter your business email address.';
  } else if (!EMAIL_PATTERN.test(data.businessEmail.trim())) {
    errors.businessEmail = 'Please enter a valid email address (e.g., name@company.com).';
  }

  if (!data.companyName.trim()) {
    errors.companyName = 'Please enter your company or organization name.';
  }

  if (!data.country.trim()) {
    errors.country = 'Please specify your country or region.';
  }

  if (
    data.businessWebsite.trim() &&
    !WEBSITE_PATTERN.test(data.businessWebsite.trim())
  ) {
    errors.businessWebsite =
      'Please enter a valid website URL (e.g., https://yourcompany.com) or leave blank.';
  }

  if (!data.serviceRequired.trim()) {
    errors.serviceRequired = 'Please select the primary service you are interested in.';
  }

  if (!data.projectDescription.trim() || data.projectDescription.trim().length < 20) {
    errors.projectDescription =
      'Please share at least a short overview of your goals or challenge (minimum 20 characters).';
  }

  if (!data.approximateBudget.trim()) {
    errors.approximateBudget = 'Please select an approximate project budget range.';
  }

  if (!data.preferredCommunication.trim()) {
    errors.preferredCommunication = 'Please choose your preferred communication method.';
  }

  return errors;
}

export function formatInquiryBrief(
  data: ProjectInquiryPayload,
  referenceId: string,
  submittedAt: string
): string {
  const lines = [
    `ANVID AI AGENCY — PROJECT INQUIRY BRIEF`,
    `Reference: ${referenceId}`,
    `Prepared: ${submittedAt}`,
    `----------------------------------------`,
    `Full Name: ${data.fullName.trim()}`,
    `Business Email: ${data.businessEmail.trim()}`,
    `Company: ${data.companyName.trim()}`,
    `Country: ${data.country.trim()}`,
    `Website: ${data.businessWebsite.trim() || 'Not provided'}`,
    `Service Required: ${data.serviceRequired}`,
    `Approximate Budget: ${data.approximateBudget}`,
    `Preferred Communication: ${data.preferredCommunication}`,
    ``,
    `Project Description:`,
    data.projectDescription.trim(),
  ];

  return lines.join('\n');
}

function generateReferenceId(): string {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ANV-${stamp}-${randomPart}`;
}

/**
 * Backend-ready submission adapter.
 *
 * When VITE_INQUIRY_ENDPOINT is configured (e.g. a Firebase Cloud Function,
 * Firestore API route, or CRM webhook), this function posts the validated JSON
 * payload directly. When unconfigured, it honestly returns `status: 'prepared'`
 * without pretending data was saved or emailed, giving the visitor a formatted
 * project brief they can copy or send via their own email client.
 */
export async function submitProjectInquiry(
  payload: ProjectInquiryPayload
): Promise<InquirySubmissionResult> {
  const referenceId = generateReferenceId();
  const submittedAt = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const normalizedPayload: ProjectInquiryPayload = {
    fullName: payload.fullName.trim(),
    businessEmail: payload.businessEmail.trim(),
    companyName: payload.companyName.trim(),
    country: payload.country.trim(),
    businessWebsite: payload.businessWebsite.trim(),
    serviceRequired: payload.serviceRequired,
    projectDescription: payload.projectDescription.trim(),
    approximateBudget: payload.approximateBudget,
    preferredCommunication: payload.preferredCommunication,
  };

  const formattedBrief = formatInquiryBrief(
    normalizedPayload,
    referenceId,
    submittedAt
  );

  const subject = encodeURIComponent(
    `Project Inquiry [${referenceId}] — ${normalizedPayload.serviceRequired} (${normalizedPayload.companyName})`
  );
  const body = encodeURIComponent(formattedBrief);
  const mailtoHref = `mailto:hello@anvidai.agency?subject=${subject}&body=${body}`;

  const endpoint = (import.meta.env.VITE_INQUIRY_ENDPOINT ?? '').trim();

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          ...normalizedPayload,
        }),
      });

      if (!response.ok) {
        return {
          status: 'error',
          referenceId,
          submittedAt,
          endpointConfigured: true,
          formattedBrief,
          mailtoHref,
          message:
            'The inquiry endpoint returned an error. You can copy your formatted brief below or send it directly via email.',
        };
      }

      return {
        status: 'delivered',
        referenceId,
        submittedAt,
        endpointConfigured: true,
        formattedBrief,
        mailtoHref,
        message:
          'Your project inquiry has been received by our backend endpoint. Our team will review your brief and follow up via your preferred channel.',
      };
    } catch {
      return {
        status: 'error',
        referenceId,
        submittedAt,
        endpointConfigured: true,
        formattedBrief,
        mailtoHref,
        message:
          'Unable to reach the configured submission endpoint right now. Your validated brief is ready below to copy or email directly.',
      };
    }
  }

  return {
    status: 'prepared',
    referenceId,
    submittedAt,
    endpointConfigured: false,
    formattedBrief,
    mailtoHref,
    message:
      'Your project brief has been validated and prepared. No live backend database or mail relay is connected in this preview yet—use the options below to copy your brief or open it in your email client, or connect a backend endpoint via VITE_INQUIRY_ENDPOINT.',
  };
}
