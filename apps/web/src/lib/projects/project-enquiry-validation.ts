import {
  EnquiryPayloadSchema,
  type EnquiryPayload,
  type EnquiryProjectInterest,
} from '@annya/shared';

export interface ProjectEnquiryFormValues {
  fullName: string;
  phone: string;
  email: string;
  message: string;
}

export type ProjectEnquiryFieldErrors = Partial<Record<keyof ProjectEnquiryFormValues, string>>;

export function validateProjectEnquiryForm(
  values: ProjectEnquiryFormValues,
  projectName: string,
  interestedProject: EnquiryProjectInterest,
): {
  valid: boolean;
  errors: ProjectEnquiryFieldErrors;
  parsed?: EnquiryPayload;
} {
  const trimmedMessage = values.message.trim();
  const payloadCandidate = {
    fullName: values.fullName,
    phone: values.phone,
    email: values.email,
    interestedProject,
    message:
      trimmedMessage.length >= 10
        ? `[Project: ${projectName}] ${trimmedMessage}`
        : trimmedMessage,
  };

  const result = EnquiryPayloadSchema.safeParse(payloadCandidate);
  if (result.success) {
    return {
      valid: true,
      errors: {},
      parsed: result.data,
    };
  }

  const errors: ProjectEnquiryFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof ProjectEnquiryFormValues | undefined;
    if (field && field in values && !errors[field]) {
      errors[field] = issue.message;
    }
  }

  return {
    valid: false,
    errors,
  };
}
