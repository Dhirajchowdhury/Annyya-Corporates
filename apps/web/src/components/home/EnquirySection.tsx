'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ENQUIRY_PROJECT_OPTIONS } from '@annya/shared';
import { COMPANY_INFO, ENQUIRY_PROJECT_LABELS } from '@/config/company';
import {
  validateEnquiryForm,
  type EnquiryFieldErrors,
  type EnquiryFormValues,
} from '@/lib/enquiry-validation';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { ContentCard } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Heading, Text } from '@/components/ui/Typography';

type SubmissionState = 'idle' | 'submitting' | 'ready_for_api' | 'error';

const INITIAL_VALUES: EnquiryFormValues = {
  fullName: '',
  email: '',
  phone: '',
  interestedProject: 'dankuni-smart-city',
  message: '',
};

const SELECT_OPTIONS = ENQUIRY_PROJECT_OPTIONS.map((value) => ({
  value,
  label: ENQUIRY_PROJECT_LABELS[value],
}));

export function EnquirySection() {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');

  const updateField = <K extends keyof EnquiryFormValues>(
    field: K,
    value: EnquiryFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submissionState !== 'idle') {
      setSubmissionState('idle');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateEnquiryForm(values);

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmissionState('idle');
      return;
    }

    setErrors({});
    setSubmissionState('submitting');

    // Prepared boundary for future Next.js BFF -> Express /api/v1/enquiries integration.
    // Do not falsely report database/CRM persistence until the backend endpoint is connected.
    await new Promise((resolve) => setTimeout(resolve, 250));
    setSubmissionState('ready_for_api');
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmissionState('idle');
  };

  return (
    <Section
      id="enquiry"
      spacing="spacious"
      surface="surface"
      className="border-t border-[var(--border-subtle)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Authentic Company Contact Details */}
          <div className="home-reveal-item flex flex-col justify-start gap-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                05. Contact &amp; Enquiry
              </p>
              <Heading level="h2">
                Speak With Our Property &amp; Advisory Team
              </Heading>
              <Text variant="body" tone="secondary">
                Share your interest in Dankuni Smart City, regional housing under{' '}
                {COMPANY_INFO.realEstateWing}, or property legal and loan support.
              </Text>
            </div>

            <div className="space-y-5 border-t border-[var(--border-subtle)] pt-6">
              {COMPANY_INFO.offices.map((office) => (
                <div key={office.title} className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-green-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)]">
                      {office.title}
                    </h3>
                    <p className="mt-0.5 text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
                      {office.address}
                    </p>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-navy-text)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)]">
                    Direct Phone &amp; WhatsApp
                  </h3>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 tabular-nums">
                    {COMPANY_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="text-[length:var(--text-body-sm)] text-[var(--brand-navy-text)] hover:underline"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-navy-text)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)]">
                    Official Email
                  </h3>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-0.5 inline-block text-[length:var(--text-body-sm)] text-[var(--brand-navy-text)] hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="home-reveal-item lg:col-span-7">
            <ContentCard elevated className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="space-y-1">
                  <Heading level="h3">Project Enquiry Form</Heading>
                  <Text variant="small" tone="muted">
                    All fields marked with * are validated before submission.
                  </Text>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    name="fullName"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    error={errors.fullName}
                  />

                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    error={errors.email}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98300 00000"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    error={errors.phone}
                  />

                  <Select
                    label="Interested Project"
                    name="interestedProject"
                    required
                    value={values.interestedProject}
                    onChange={(e) => updateField('interestedProject', e.target.value)}
                    error={errors.interestedProject}
                    options={SELECT_OPTIONS}
                  />
                </div>

                <Textarea
                  label="Message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Share preferred plot sizes, location preferences, or legal/loan consultation questions..."
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  error={errors.message}
                />

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    loading={submissionState === 'submitting'}
                    rightIcon={<Send className="h-4 w-4" aria-hidden="true" />}
                  >
                    {submissionState === 'submitting' ? 'Validating...' : 'Send Enquiry'}
                  </Button>
                  <Button type="button" variant="outline" onClick={handleReset}>
                    Reset Form
                  </Button>
                </div>

                {submissionState === 'ready_for_api' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] p-4 text-[length:var(--text-body-sm)] text-[var(--status-info)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="font-semibold">
                        Enquiry details validated — Express API submission pending backend wiring
                      </p>
                      <p className="text-[length:var(--text-caption)] leading-relaxed">
                        Online enquiry submission will connect to the Annya Corporate Express API
                        in the upcoming backend phase. For immediate assistance today, please call{' '}
                        <a
                          href={`tel:${COMPANY_INFO.primaryPhone.replace(/\s+/g, '')}`}
                          className="font-medium underline"
                        >
                          {COMPANY_INFO.primaryPhone}
                        </a>{' '}
                        or email{' '}
                        <a href={`mailto:${COMPANY_INFO.email}`} className="font-medium underline">
                          {COMPANY_INFO.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                {submissionState === 'error' && (
                  <div
                    role="alert"
                    className="rounded-[var(--radius-md)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] p-4 text-[length:var(--text-body-sm)] text-[var(--status-error)]"
                  >
                    Unable to send enquiry right now. Please try again or call{' '}
                    {COMPANY_INFO.primaryPhone}.
                  </div>
                )}
              </form>
            </ContentCard>
          </div>
        </div>
      </Container>
    </Section>
  );
}
