import { EnquiryPayloadSchema, type EnquiryPayload } from '@annya/shared';

export interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  interestedProject: string;
  message: string;
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export function validateEnquiryForm(values: EnquiryFormValues): {
  valid: boolean;
  errors: EnquiryFieldErrors;
  parsed?: EnquiryPayload;
} {
  const result = EnquiryPayloadSchema.safeParse(values);
  if (result.success) {
    return {
      valid: true,
      errors: {},
      parsed: result.data,
    };
  }

  const errors: EnquiryFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof EnquiryFormValues | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }

  return {
    valid: false,
    errors,
  };
}
