'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '@/config/company';
import {
  DANKUNI_PLOT_SIZE_OPTIONS,
  DANKUNI_PROJECT_PROFILE,
} from '@/config/dankuni-smart-city';
import {
  validateDankuniEnquiryForm,
  type DankuniEnquiryFieldErrors,
  type DankuniEnquiryFormValues,
} from '@/lib/dankuni-enquiry-validation';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { ContentCard } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Heading, Text } from '@/components/ui/Typography';

type SubmissionState = 'idle' | 'submitting' | 'ready_for_api' | 'error';

const INITIAL_VALUES: DankuniEnquiryFormValues = {
  fullName: '',
  phone: '',
  email: '',
  plotSizePreference: '720-1080',
  message: '',
};

export function DankuniEnquiry() {
  const [values, setValues] = useState<DankuniEnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<DankuniEnquiryFieldErrors>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');

  const updateField = <K extends keyof DankuniEnquiryFormValues>(
    field: K,
    value: DankuniEnquiryFormValues[K],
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
    const validation = validateDankuniEnquiryForm(values);

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmissionState('idle');
      return;
    }

    setErrors({});
    setSubmissionState('submitting');

    // Prepared boundary for future Next.js BFF -> Express /api/v1/enquiries integration.
    // Do not fabricate backend persistence before Express & PostgreSQL integration.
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
      id="contact"
      spacing="spacious"
      surface="canvas"
      className="scroll-mt-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Dankuni Corridor + Company Contact Details */}
          <div className="dankuni-reveal-item flex flex-col justify-start gap-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
                06. Contact &amp; Plot Enquiry
              </p>
              <Heading level="h2">
                Enquire About Dankuni Smart City Plots
              </Heading>
              <Text variant="body" tone="secondary">
                Connect with our advisory team for standard or corner plot availability (720
                – 3,600 sq. ft.), legal documentation review, home-finance guidance, or an
                accompanied Dankuni site visit.
              </Text>
            </div>

            <div className="space-y-5 border-t border-[var(--border-subtle)] pt-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-green-text)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-[length:var(--text-body-sm)] font-semibold text-[var(--text-primary)]">
                    Project Site Corridor
                  </h3>
                  <p className="mt-0.5 text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
                    {DANKUNI_PROJECT_PROFILE.corridorAddress}
                  </p>
                </div>
              </div>

              {COMPANY_INFO.offices.map((office) => (
                <div key={office.title} className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-navy-text)]"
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

          {/* Right Column: Project-Specific Validated Enquiry Form */}
          <div className="dankuni-reveal-item lg:col-span-7">
            <ContentCard elevated className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="space-y-1 border-b border-[var(--border-subtle)] pb-4">
                  <p className="text-[length:var(--text-caption)] font-medium text-[var(--brand-green-text)]">
                    Selected Project · Dankuni Smart City (Hooghly)
                  </p>
                  <Heading level="h3">Dankuni Smart City Plot Enquiry</Heading>
                  <Text variant="small" tone="muted">
                    Fields marked with * are validated against the shared enquiry contract.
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
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

                  <Select
                    label="Plot Size Preference"
                    name="plotSizePreference"
                    required
                    value={values.plotSizePreference}
                    onChange={(e) => updateField('plotSizePreference', e.target.value)}
                    error={errors.plotSizePreference}
                    options={DANKUNI_PLOT_SIZE_OPTIONS}
                  />
                </div>

                <Textarea
                  label="Message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Share preferred plot type (standard or corner), site visit dates, or home-finance questions..."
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
                        Dankuni Smart City enquiry validated — Express API submission pending
                        backend wiring
                      </p>
                      <p className="text-[length:var(--text-caption)] leading-relaxed">
                        Online enquiry persistence will connect to the Annya Corporate Express
                        backend in the upcoming API integration phase. For immediate plot
                        availability or a site visit today, please call{' '}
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
                    Unable to submit your Dankuni Smart City enquiry right now. Please try
                    again or call {COMPANY_INFO.primaryPhone}.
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
