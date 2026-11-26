import { z } from 'zod';
import { EnquiryPayloadSchema, type EnquiryPayload } from '@annya/shared';

export const DANKUNI_PLOT_PREFERENCES = [
  '720-1080',
  '1081-1800',
  '1801-3600',
  'advisory',
] as const;

export type DankuniPlotPreference = (typeof DANKUNI_PLOT_PREFERENCES)[number];

export interface DankuniEnquiryFormValues {
  fullName: string;
  phone: string;
  email: string;
  plotSizePreference: string;
  message: string;
}

export type DankuniEnquiryFieldErrors = Partial<
  Record<keyof DankuniEnquiryFormValues, string>
>;

export const DankuniEnquiryFormSchema = z.object({
  fullName: EnquiryPayloadSchema.shape.fullName,
  phone: EnquiryPayloadSchema.shape.phone,
  email: EnquiryPayloadSchema.shape.email,
  plotSizePreference: z.enum(DANKUNI_PLOT_PREFERENCES, {
    message: 'Please choose your preferred plot size range.',
  }),
  message: EnquiryPayloadSchema.shape.message,
});

const PLOT_PREFERENCE_SUMMARY: Record<DankuniPlotPreference, string> = {
  '720-1080': '720 – 1,080 sq. ft. (Compact Standard Plot)',
  '1081-1800': '1,081 – 1,800 sq. ft. (Mid-Size Residential Plot)',
  '1801-3600': '1,801 – 3,600 sq. ft. (Large / Corner Plot Option)',
  advisory: 'Plot Size & Site Visit Guidance',
};

export function validateDankuniEnquiryForm(values: DankuniEnquiryFormValues): {
  valid: boolean;
  errors: DankuniEnquiryFieldErrors;
  apiPayload?: EnquiryPayload;
} {
  const result = DankuniEnquiryFormSchema.safeParse(values);
  if (!result.success) {
    const errors: DankuniEnquiryFieldErrors = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof DankuniEnquiryFormValues | undefined;
      if (field && !errors[field]) {
        errors[field] = issue.message;
      }
    }
    return { valid: false, errors };
  }

  const plotSummary = PLOT_PREFERENCE_SUMMARY[result.data.plotSizePreference];
  const combinedMessage = `[Plot Preference: ${plotSummary}] ${result.data.message}`;

  // Guarantee full compatibility with the shared EnquiryPayload contract
  const apiPayload = EnquiryPayloadSchema.parse({
    fullName: result.data.fullName,
    phone: result.data.phone,
    email: result.data.email,
    interestedProject: 'dankuni-smart-city',
    message: combinedMessage.slice(0, 2000),
  });

  return {
    valid: true,
    errors: {},
    apiPayload,
  };
}
