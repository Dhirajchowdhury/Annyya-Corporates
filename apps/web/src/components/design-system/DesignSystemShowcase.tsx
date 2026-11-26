'use client';

import { useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { ProjectCardData } from '@annya/shared';
import { AccountPlaceholder } from '@/components/layout/AccountPlaceholder';
import { Container } from '@/components/layout/Container';
import { Dropdown } from '@/components/layout/Dropdown';
import { FooterFoundation } from '@/components/layout/FooterFoundation';
import { Cluster, Grid, Stack } from '@/components/layout/Grid';
import { NavbarFoundation } from '@/components/layout/NavbarFoundation';
import { Section } from '@/components/layout/Section';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { GsapScrollShowcase } from '@/components/motion/GsapScrollShowcase';
import { Reveal } from '@/components/motion/Reveal';
import {
  Badge,
  Button,
  ContentCard,
  DisplayHeading,
  Divider,
  EmptyState,
  Heading,
  ImageCard,
  InfoCard,
  Input,
  LoadingState,
  ProjectCardFoundation,
  ProjectCardSkeleton,
  Select,
  Skeleton,
  Text,
  Textarea,
} from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

const BRAND_SWATCHES = [
  {
    name: 'Primary Navy',
    token: '--brand-navy',
    hex: '#174783',
    usage: 'Primary CTAs, structural anchors, corporate trust marks',
    swatchClass: 'bg-[#174783] text-white',
  },
  {
    name: 'Primary Green',
    token: '--brand-green',
    hex: '#75BD29',
    usage: 'Secondary accents, architectural highlights, active markers',
    swatchClass: 'bg-[#75BD29] text-[#0E1F05]',
  },
  {
    name: 'Off-White Canvas',
    token: '--bg-canvas (Light)',
    hex: '#F5F7FA',
    usage: 'Default light-mode canvas and breathable editorial spacing',
    swatchClass: 'bg-[#F5F7FA] text-[#172B45] border-b border-[var(--border-subtle)]',
  },
  {
    name: 'Dark Slate',
    token: '--bg-surface-elevated (Dark)',
    hex: '#172B45',
    usage: 'Primary light ink, dark-mode elevated surfaces, contrast sections',
    swatchClass: 'bg-[#172B45] text-[#F5F7FA]',
  },
] as const;

const TEMPLATE_PROJECTS: readonly ProjectCardData[] = [
  {
    id: 'template-flagship',
    slug: 'dankuni-smart-city',
    title: 'Dankuni Smart City (Template Specimen)',
    locationLabel: 'Dankuni Corridor',
    categoryLabel: 'Flagship Township',
    status: 'ONGOING',
    isFlagship: true,
    summary:
      'Structural card specimen demonstrating how flagship project metadata, local /assets/ media slots, and dedicated route links render across light and dark themes.',
  },
  {
    id: 'template-catalogue',
    slug: 'project-slug-template',
    title: 'Dynamic Catalogue Project (Template Specimen)',
    locationLabel: 'Regional Location',
    categoryLabel: 'Real Estate Development',
    status: 'UPCOMING',
    isFlagship: false,
    summary:
      'Reusable card specimen designed to scale to 25+ database-driven developments without individual hardcoded templates.',
  },
];

export function DesignSystemShowcase() {
  const [loadingDemo, setLoadingDemo] = useState(false);
  const [activeMotionCard, setActiveMotionCard] = useState(0);
  const [selectedNavTarget, setSelectedNavTarget] = useState('Dankuni Overview');
  const [bffResult, setBffResult] = useState<string | null>(null);
  const [bffLoading, setBffLoading] = useState(false);

  // Interactive Form Validation Specimen State
  const [fullName, setFullName] = useState('');
  const [inquiryType, setInquiryType] = useState('');
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    inquiryType?: string;
    notes?: string;
  }>({});
  const [formSuccess, setFormSuccess] = useState(false);

  const handleTriggerLoading = () => {
    setLoadingDemo(true);
    setTimeout(() => setLoadingDemo(false), 1200);
  };

  const handleBffCheck = async () => {
    setBffLoading(true);
    try {
      const res = await fetch('/api/health');
      const json = await res.json();
      setBffResult(
        res.ok
          ? `BFF Proxy OK · Express API (${json.express?.data?.phase ?? 'connected'})`
          : `BFF Proxy OK · Express API status: ${json.upstreamStatus}`,
      );
    } catch {
      setBffResult('BFF Proxy check failed.');
    } finally {
      setBffLoading(false);
    }
  };

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof formErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter at least 2 characters for your name.';
    }
    if (!inquiryType) {
      nextErrors.inquiryType = 'Please select an enquiry category.';
    }
    if (notes.trim().length < 8) {
      nextErrors.notes = 'Please provide at least 8 characters of detail.';
    }
    setFormErrors(nextErrors);
    setFormSuccess(Object.keys(nextErrors).length === 0);
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <NavbarFoundation currentPath="/design-system" />

      <main className="flex-1">
        {/* Header / Intro */}
        <Section spacing="default" surface="surface" className="border-b border-[var(--border-subtle)]">
          <Container>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <Stack gap="sm" className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-[length:var(--text-label)] font-medium text-[var(--brand-navy-text)]">
                  <span>Internal Preview Route</span>
                  <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--brand-green-text)]">
                    Active Theme:{' '}
                    <span className="dark:hidden">Light</span>
                    <span className="hidden dark:inline">Dark</span>
                  </span>
                </div>
                <DisplayHeading>Annya Corporate Design System</DisplayHeading>
                <Text variant="lead" tone="secondary">
                  Provisional brand identity, responsive typographic scale, reusable components,
                  navigation foundations, and motion architecture for Annya Corporate V1.
                </Text>
              </Stack>

              <div className="flex flex-wrap items-center gap-3">
                <ThemeToggle showLabel />
                <Button
                  variant="outline"
                  onClick={handleBffCheck}
                  loading={bffLoading}
                  leftIcon={<Activity className="h-4 w-4" aria-hidden="true" />}
                >
                  Test BFF → Express
                </Button>
              </div>
            </div>

            {bffResult && (
              <div className="mt-5 rounded-[var(--radius-md)] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-4 py-3 text-[length:var(--text-body-sm)] text-[var(--status-info)] font-medium">
                {bffResult}
              </div>
            )}
          </Container>
        </Section>

        {/* 1. Brand Colours & Semantic Tokens */}
        <Section spacing="default" surface="canvas">
          <Container>
            <Stack gap="lg">
              <div className="max-w-2xl space-y-2">
                <Text variant="label" tone="accent">
                  01. Colour Architecture
                </Text>
                <Heading level="h2">Brand Palette & Semantic Tokens</Heading>
                <Text variant="body" tone="secondary">
                  Provisional colours stored as CSS custom properties in tokens.css for effortless
                  global updates, paired with light and dark surface contrast tokens.
                </Text>
              </div>

              <Grid cols={4} gap="md">
                {BRAND_SWATCHES.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  >
                    <div className={`h-24 p-4 flex items-end justify-between ${swatch.swatchClass}`}>
                      <span className="font-mono text-xs font-medium">{swatch.hex}</span>
                    </div>
                    <div className="p-4 space-y-1.5">
                      <Heading level="h4">{swatch.name}</Heading>
                      <Text variant="caption" tone="brand" className="font-mono">
                        {swatch.token}
                      </Text>
                      <Text variant="small" tone="muted">
                        {swatch.usage}
                      </Text>
                    </div>
                  </div>
                ))}
              </Grid>

              <ContentCard>
                <Stack gap="md">
                  <Heading level="h4">Semantic Surface, Text & Status Tokens</Heading>
                  <Grid cols={4} gap="sm">
                    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                      <Text variant="caption" tone="muted">Canvas</Text>
                      <Text variant="small" tone="primary" className="font-medium mt-0.5">--bg-canvas</Text>
                    </div>
                    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
                      <Text variant="caption" tone="muted">Surface</Text>
                      <Text variant="small" tone="primary" className="font-medium mt-0.5">--bg-surface</Text>
                    </div>
                    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3.5">
                      <Text variant="caption" tone="muted">Elevated</Text>
                      <Text variant="small" tone="primary" className="font-medium mt-0.5">--bg-surface-elevated</Text>
                    </div>
                    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-3.5">
                      <Text variant="caption" tone="muted">Subtle</Text>
                      <Text variant="small" tone="primary" className="font-medium mt-0.5">--bg-surface-subtle</Text>
                    </div>
                  </Grid>
                  <Cluster gap="sm">
                    <Badge tone="success" icon={<CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}>
                      Success State
                    </Badge>
                    <Badge tone="warning">Warning State</Badge>
                    <Badge tone="error">Error State</Badge>
                    <Badge tone="info">Information State</Badge>
                    <Badge tone="neutral">Neutral Metadata</Badge>
                  </Cluster>
                </Stack>
              </ContentCard>
            </Stack>
          </Container>
        </Section>

        {/* 2. Typography Hierarchy */}
        <Section spacing="default" surface="surface" className="border-y border-[var(--border-subtle)]">
          <Container>
            <Stack gap="lg">
              <div className="max-w-2xl space-y-2">
                <Text variant="label" tone="accent">
                  02. Typography System
                </Text>
                <Heading level="h2">Outfit Display · DM Sans Body · JetBrains Mono</Heading>
                <Text variant="body" tone="secondary">
                  Fluid clamp() type scale calibrated for small smartphone screens through 1440px+
                  desktop monitors with balanced line wrapping.
                </Text>
              </div>

              <ContentCard>
                <Stack gap="md">
                  <div className="flex flex-col gap-1">
                    <Text variant="caption" tone="muted" className="font-mono">
                      Display · clamp(2.25rem, 4.2vw, 3.75rem)
                    </Text>
                    <DisplayHeading as="h2">Architectural Developments Built for Longevity</DisplayHeading>
                  </div>
                  <Divider />
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Stack gap="sm">
                      <div>
                        <Text variant="caption" tone="muted" className="font-mono">H1 · clamp(1.875rem, 3.2vw, 2.875rem)</Text>
                        <Heading level="h1">Primary Section Headline</Heading>
                      </div>
                      <div>
                        <Text variant="caption" tone="muted" className="font-mono">H2 · clamp(1.5rem, 2.4vw, 2.125rem)</Text>
                        <Heading level="h2">Portfolio & Township Overview</Heading>
                      </div>
                      <div>
                        <Text variant="caption" tone="muted" className="font-mono">H3 · clamp(1.25rem, 1.8vw, 1.5rem)</Text>
                        <Heading level="h3">Project Card & Feature Title</Heading>
                      </div>
                      <div>
                        <Text variant="caption" tone="muted" className="font-mono">H4 · clamp(1.0625rem, 1.3vw, 1.25rem)</Text>
                        <Heading level="h4">Supporting Subheading</Heading>
                      </div>
                    </Stack>

                    <Stack gap="sm">
                      <div>
                        <Text variant="caption" tone="muted" className="font-mono">Body Large</Text>
                        <Text variant="lead" tone="primary">
                          Lead editorial copy for introductory statements and executive narratives.
                        </Text>
                      </div>
                      <div>
                        <Text variant="caption" tone="muted" className="font-mono">Body Regular · 1rem / 1.65</Text>
                        <Text variant="body" tone="secondary">
                          Standard corporate body copy optimized for sustained reading across mobile and desktop viewports.
                        </Text>
                      </div>
                      <div>
                        <Text variant="caption" tone="muted" className="font-mono">Body Small · 0.875rem</Text>
                        <Text variant="small" tone="secondary">
                          Secondary descriptions, card summaries, and structured supporting details.
                        </Text>
                      </div>
                      <Cluster gap="md">
                        <Text variant="label" tone="brand">Field Label Style</Text>
                        <Text variant="caption" tone="muted">Caption & Metadata</Text>
                        <Text variant="small" tone="primary" tabular className="font-mono">
                          01 · 25+ · 2026
                        </Text>
                      </Cluster>
                    </Stack>
                  </div>
                </Stack>
              </ContentCard>
            </Stack>
          </Container>
        </Section>

        {/* 3. Buttons & Navigation Foundations */}
        <Section spacing="default" surface="canvas">
          <Container>
            <Stack gap="lg">
              <div className="max-w-2xl space-y-2">
                <Text variant="label" tone="accent">
                  03. Interactive Controls & Navigation
                </Text>
                <Heading level="h2">Buttons, Dropdowns & Header Primitives</Heading>
                <Text variant="body" tone="secondary">
                  All interactive controls satisfy a minimum 40px–44px touch target height and
                  preserve single-line text alignment across mobile and desktop.
                </Text>
              </div>

              <Grid cols={2} gap="md">
                <ContentCard>
                  <Stack gap="md">
                    <Heading level="h4">Button Variations</Heading>
                    <Cluster gap="sm">
                      <Button variant="primary" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
                        Primary Action
                      </Button>
                      <Button variant="secondary">Secondary Green</Button>
                      <Button variant="outline">Outline Button</Button>
                      <Button variant="text">Text Action</Button>
                      <Button variant="icon" aria-label="Search projects">
                        <Search className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </Cluster>

                    <Divider />

                    <Heading level="h4">Sizes & States</Heading>
                    <Cluster gap="sm">
                      <Button size="sm" variant="outline">Small (40px)</Button>
                      <Button size="md" variant="primary">Medium (44px)</Button>
                      <Button size="lg" variant="primary">Large (48px)</Button>
                      <Button
                        variant="outline"
                        loading={loadingDemo}
                        onClick={handleTriggerLoading}
                      >
                        {loadingDemo ? 'Processing' : 'Trigger Loading'}
                      </Button>
                      <Button variant="primary" disabled>
                        Disabled
                      </Button>
                    </Cluster>
                  </Stack>
                </ContentCard>

                <ContentCard>
                  <Stack gap="md">
                    <Heading level="h4">Navigation Foundations</Heading>
                    <Text variant="small" tone="muted">
                      Keyboard-accessible dropdown, theme switcher, and future customer portal
                      placeholder (non-CRM).
                    </Text>

                    <Cluster gap="sm">
                      <Dropdown
                        label={`Route: ${selectedNavTarget}`}
                        options={[
                          {
                            id: 'overview',
                            label: 'Dankuni Overview',
                            description: 'Flagship township anchor route',
                            icon: <Compass className="h-4 w-4" aria-hidden="true" />,
                            onSelect: () => setSelectedNavTarget('Dankuni Overview'),
                          },
                          {
                            id: 'location',
                            label: 'Location & Connectivity',
                            description: 'OpenStreetMap integration slot',
                            icon: <MapPin className="h-4 w-4" aria-hidden="true" />,
                            onSelect: () => setSelectedNavTarget('Location & Connectivity'),
                          },
                          {
                            id: 'amenities',
                            label: 'Amenities & Masterplan',
                            description: 'Verified amenities catalogue',
                            icon: <Layers className="h-4 w-4" aria-hidden="true" />,
                            onSelect: () => setSelectedNavTarget('Amenities & Masterplan'),
                          },
                        ]}
                      />
                      <ThemeToggle showLabel />
                      <AccountPlaceholder />
                    </Cluster>
                  </Stack>
                </ContentCard>
              </Grid>
            </Stack>
          </Container>
        </Section>

        {/* 4. Cards & Responsive Grid */}
        <Section spacing="default" surface="surface" className="border-y border-[var(--border-subtle)]">
          <Container>
            <Stack gap="lg">
              <div className="max-w-2xl space-y-2">
                <Text variant="label" tone="accent">
                  04. Cards & Responsive Grid
                </Text>
                <Heading level="h2">Scalable Card Foundations</Heading>
                <Text variant="body" tone="secondary">
                  Designed for the Dankuni Smart City flagship experience and 25+ dynamic
                  catalogue projects, with resilient local media asset slots.
                </Text>
              </div>

              <Grid cols={2} gap="md">
                {TEMPLATE_PROJECTS.map((project) => (
                  <ProjectCardFoundation key={project.id} project={project} />
                ))}
              </Grid>

              <Grid cols={3} gap="md">
                <ImageCard
                  aspect="4/3"
                  title="Image Card Foundation"
                  caption="Aspect-ratio locked container with zero-broken-image CSS fallback until local photography is added under /assets/."
                  alt="Media container specimen"
                />
                <InfoCard
                  icon={<Building2 className="h-5 w-5" aria-hidden="true" />}
                  title="Information Card"
                  description="Structured card primitive for corporate pillars, architectural specifications, and key differentiators."
                  action={
                    <Button size="sm" variant="text">
                      Learn More
                    </Button>
                  }
                />
                <ContentCard elevated className="flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <Heading level="h4">Standard Content Card</Heading>
                    <Text variant="small" tone="secondary">
                      Clean hairline boundary with single-level elevation token and generous
                      internal padding (24px).
                    </Text>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <div className="rounded-[var(--radius-sm)] bg-[var(--bg-surface-subtle)] p-2 text-center font-mono text-xs">
                      Col 1
                    </div>
                    <div className="rounded-[var(--radius-sm)] bg-[var(--bg-surface-subtle)] p-2 text-center font-mono text-xs">
                      Col 2
                    </div>
                    <div className="rounded-[var(--radius-sm)] bg-[var(--bg-surface-subtle)] p-2 text-center font-mono text-xs">
                      Col 3
                    </div>
                  </div>
                </ContentCard>
              </Grid>
            </Stack>
          </Container>
        </Section>

        {/* 5. Form Controls & Feedback States */}
        <Section spacing="default" surface="canvas">
          <Container>
            <Stack gap="lg">
              <div className="max-w-2xl space-y-2">
                <Text variant="label" tone="accent">
                  05. Form Controls & System States
                </Text>
                <Heading level="h2">Accessible Forms, Loading, Empty & Skeleton States</Heading>
              </div>

              <Grid cols={2} gap="lg">
                <ContentCard>
                  <form onSubmit={handleFormSubmit} noValidate className="flex flex-col gap-4">
                    <Heading level="h4">Form Validation Specimen</Heading>
                    <Input
                      label="Full Name"
                      required
                      placeholder="Enter full name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setFormSuccess(false);
                      }}
                      error={formErrors.fullName}
                      helperText="Minimum 2 characters required."
                    />
                    <Select
                      label="Project Interest"
                      required
                      placeholder="Choose a category"
                      value={inquiryType}
                      onChange={(e) => {
                        setInquiryType(e.target.value);
                        setFormSuccess(false);
                      }}
                      error={formErrors.inquiryType}
                      options={[
                        { value: 'dankuni', label: 'Dankuni Smart City' },
                        { value: 'residential', label: 'Residential Projects' },
                        { value: 'commercial', label: 'Commercial Developments' },
                      ]}
                    />
                    <Textarea
                      label="Enquiry Details"
                      required
                      placeholder="Write a brief message to test validation..."
                      value={notes}
                      onChange={(e) => {
                        setNotes(e.target.value);
                        setFormSuccess(false);
                      }}
                      error={formErrors.notes}
                    />
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Button type="submit" variant="primary">
                        Validate Form
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setFullName('');
                          setInquiryType('');
                          setNotes('');
                          setFormErrors({});
                          setFormSuccess(false);
                        }}
                      >
                        Reset
                      </Button>
                    </div>
                    {formSuccess && (
                      <div
                        role="status"
                        className="rounded-[var(--radius-md)] border border-[var(--status-success-border)] bg-[var(--status-success-bg)] px-4 py-3 text-[length:var(--text-body-sm)] text-[var(--status-success)] font-medium"
                      >
                        Validation passed. Form controls are ready for Express API validation wiring.
                      </div>
                    )}
                  </form>
                </ContentCard>

                <Stack gap="md">
                  <LoadingState compact label="Fetching project catalogue from Express API..." />
                  <EmptyState
                    title="No Matching Developments"
                    description="Reusable empty state for future project search and status filter combinations."
                    icon={<SlidersHorizontal className="h-5 w-5" aria-hidden="true" />}
                    action={
                      <Button size="sm" variant="outline">
                        Reset Filters
                      </Button>
                    }
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ProjectCardSkeleton />
                    <ContentCard className="space-y-3">
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-7 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                      <Skeleton className="h-10 w-32 mt-2" />
                    </ContentCard>
                  </div>
                </Stack>
              </Grid>
            </Stack>
          </Container>
        </Section>

        {/* 6. Animation Foundation (Motion + GSAP) */}
        <Section spacing="default" surface="surface" className="border-t border-[var(--border-subtle)]">
          <Container>
            <Stack gap="lg">
              <div className="max-w-2xl space-y-2">
                <Text variant="label" tone="accent">
                  06. Animation Foundation
                </Text>
                <Heading level="h2">GSAP Scroll Choreography & Motion UI</Heading>
                <Text variant="body" tone="secondary">
                  Purposeful entrance curves, compositor-only transforms, and full
                  prefers-reduced-motion compliance.
                </Text>
              </div>

              <GsapScrollShowcase />

              <Reveal>
                <ContentCard>
                  <Stack gap="md">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <Heading level="h4">Motion for React Interactive State Specimen</Heading>
                        <Text variant="small" tone="muted">
                          Select a focus card below to preview GPU-composited layout transitions.
                        </Text>
                      </div>
                      <Cluster gap="xs">
                        {['Architecture', 'Performance', 'Accessibility'].map((tab, idx) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveMotionCard(idx)}
                            className={`min-h-[40px] px-3.5 py-1.5 rounded-[var(--radius-md)] text-[length:var(--text-body-sm)] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              activeMotionCard === idx
                                ? 'bg-[var(--brand-navy)] text-[var(--text-on-navy)]'
                                : 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {tab}
                          </button>
                        ))}
                      </Cluster>
                    </div>

                    <motion.div
                      key={activeMotionCard}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={MOTION_TRANSITION.standard}
                      className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 flex items-start gap-3"
                    >
                      <Sparkles className="h-5 w-5 text-[var(--brand-green-text)] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-1">
                        <Text variant="body" tone="primary" className="font-medium">
                          {activeMotionCard === 0 && 'Architectural Easing Curve [0.16, 1, 0.3, 1]'}
                          {activeMotionCard === 1 && 'Mobile 60fps Compositor Budget'}
                          {activeMotionCard === 2 && 'MotionConfig reducedMotion="user"'}
                        </Text>
                        <Text variant="small" tone="secondary">
                          {activeMotionCard === 0 &&
                            'Used for drawers, dropdowns, and card entrances so interfaces settle smoothly without bounce.'}
                          {activeMotionCard === 1 &&
                            'Avoids animating layout geometry (width, height, top, left) on scroll or hover.'}
                          {activeMotionCard === 2 &&
                            'Automatically respects OS-level reduced motion settings across every Motion component.'}
                        </Text>
                      </div>
                    </motion.div>
                  </Stack>
                </ContentCard>
              </Reveal>
            </Stack>
          </Container>
        </Section>
      </main>

      <FooterFoundation />
    </div>
  );
}
