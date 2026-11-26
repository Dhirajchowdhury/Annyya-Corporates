import { z } from 'zod';

export const ENQUIRY_PROJECT_OPTIONS = [
  'dankuni-smart-city',
  'nijashree-awas-river-links',
  'residential-developments',
  'property-consulting-and-loans',
  'general-corporate-enquiry',
] as const;

export type EnquiryProjectInterest = (typeof ENQUIRY_PROJECT_OPTIONS)[number];

export const EnquiryPayloadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Full name cannot exceed 120 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(24, 'Phone number is too long.')
    .regex(/^[+\d\s()-]{7,24}$/, 'Phone number may only contain digits, spaces, +, -, or parentheses.'),
  interestedProject: z.enum(ENQUIRY_PROJECT_OPTIONS, {
    message: 'Please select a project or service of interest.',
  }),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief message (at least 10 characters).')
    .max(2000, 'Message cannot exceed 2000 characters.'),
});

export type EnquiryPayload = z.infer<typeof EnquiryPayloadSchema>;

export const CONTACT_ENQUIRY_TYPES = [
  'real-estate-development',
  'property-legal-assistance',
  'home-loan-assistance',
  'site-visit-and-advisory',
  'general-corporate-enquiry',
] as const;

export type ContactEnquiryType = (typeof CONTACT_ENQUIRY_TYPES)[number];

export const ContactEnquiryPayloadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Full name cannot exceed 120 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(24, 'Phone number is too long.')
    .regex(/^[+\d\s()-]{7,24}$/, 'Phone number may only contain digits, spaces, +, -, or parentheses.'),
  enquiryType: z.enum(CONTACT_ENQUIRY_TYPES, {
    message: 'Please select the type of enquiry.',
  }),
  interestedProject: z
    .string()
    .trim()
    .min(1, 'Please select a project or service scope.')
    .max(120, 'Project identifier is too long.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief message (at least 10 characters).')
    .max(2000, 'Message cannot exceed 2000 characters.'),
});

export type ContactEnquiryPayload = z.infer<typeof ContactEnquiryPayloadSchema>;
