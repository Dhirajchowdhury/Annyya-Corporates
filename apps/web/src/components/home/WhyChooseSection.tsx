import { WHY_CHOOSE_PILLARS } from '@/config/company';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';

export function WhyChooseSection() {
  return (
    <Section id="why-choose-annya" spacing="spacious" surface="canvas">
      <Container>
        <div className="flex flex-col gap-10">
          <div className="home-reveal-item max-w-2xl space-y-3">
            <p className="text-[length:var(--text-label)] font-medium text-[var(--brand-green-text)]">
              04. Why Choose Annya Corporate
            </p>
            <Heading level="h2">
              Structured Real-Estate Advisory With Personal Accountability
            </Heading>
            <Text variant="body" tone="secondary">
              Grounded in attentive client listening, legal and financial integration, and
              accessible offices across Hooghly.
            </Text>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="home-reveal-item flex flex-col justify-between gap-4 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 transition-[border-color,box-shadow] duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[length:var(--text-caption)] font-medium">
                    <span className="font-mono text-[var(--brand-green-text)] tabular-nums">
                      {pillar.index}
                    </span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="text-[var(--text-muted)]">{pillar.summary}</span>
                  </div>

                  <Heading level="h3">{pillar.title}</Heading>

                  <Text variant="body" tone="secondary">
                    {pillar.detail}
                  </Text>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
