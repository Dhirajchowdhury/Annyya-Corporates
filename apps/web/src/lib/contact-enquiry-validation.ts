import {
  CONTACT_ENQUIRY_TYPES,
  ContactEnquiryPayloadSchema,
  type ContactEnquiryPayload,
  type ContactEnquiryType,
} from '@annya/shared';
import { CONTACT_ENQUIRY_TYPE_LABELS } from '../config/corporate-about';
import type { ProjectRecord } from './projects/project-types';

export interface ContactEnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  enquiryType: ContactEnquiryType;
  interestedProject: string;
  message: string;
}

export type ContactEnquiryFieldErrors = Partial<Record<keyof ContactEnquiryFormValues, string>>;

export interface ContactSelectOption {
  value: string;
  label: string;
}

export function getContactEnquiryTypeOptions(): readonly ContactSelectOption[] {
  return CONTACT_ENQUIRY_TYPES.map((value) => ({
    value,
    label: CONTACT_ENQUIRY_TYPE_LABELS[value],
  }));
}

/**
 * Builds the project selection dropdown strictly from the flagship development plus
 * actual published project records supplied by ProjectRepository (never invented records).
 */
export function buildContactProjectOptions(
  publishedProjects: readonly ProjectRecord[],
): readonly ContactSelectOption[] {
  const options: ContactSelectOption[] = [
    {
      value: 'dankuni-smart-city',
      label: 'Dankuni Smart City — Flagship Plotted Community (Dankuni, Hooghly)',
    },
  ];

  for (const project of publishedProjects) {
    if (project.slug === 'dankuni-smart-city' || !project.published) {
      continue;
    }
    options.push({
      value: project.slug,
      label: `${project.name} — ${project.location}`,
    });
  }

  options.push({
    value: 'general-service-enquiry',
    label: 'General Advisory / Legal or Home Loan Support (Not Project-Specific)',
  });

  return options;
}

export function validateContactEnquiryForm(
  values: ContactEnquiryFormValues,
  allowedProjectSlugs?: readonly string[],
): {
  valid: boolean;
  errors: ContactEnquiryFieldErrors;
  parsed?: ContactEnquiryPayload;
} {
  const result = ContactEnquiryPayloadSchema.safeParse(values);
  const errors: ContactEnquiryFieldErrors = {};

  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof ContactEnquiryFormValues | undefined;
      if (field && !errors[field]) {
        errors[field] = issue.message;
      }
    }
  }

  if (
    allowedProjectSlugs &&
    allowedProjectSlugs.length > 0 &&
    !allowedProjectSlugs.includes(values.interestedProject)
  ) {
    errors.interestedProject = 'Please select one of the available projects or service scopes.';
  }

  if (Object.keys(errors).length > 0 || !result.success) {
    return {
      valid: false,
      errors,
    };
  }

  return {
    valid: true,
    errors: {},
    parsed: result.data,
  };
}
