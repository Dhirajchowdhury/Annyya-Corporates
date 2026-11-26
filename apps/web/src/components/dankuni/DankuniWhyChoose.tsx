import { DANKUNI_WHY_CHOOSE } from '@/config/dankuni-smart-city';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';

export function DankuniWhyChoose() {
  return (
    <Section
      id="why-choose"
      spacing="spacious"
      surface="contrast"
      className="scroll-mt-32"
    >
      <Container>
        <div className="flex flex-col gap-10">
          <div className="dankuni-reveal-item max-w-3xl space-y-3">
            <p className="text-[length:var(--text-label)] font-medium text-[#9AE04F]">
              05. Why Choose Dankuni Smart City
            </p>
            <h2 className="font-display text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.02em] text-white [text-wrap:balance]">
              Built Around Verified Infrastructure, Clear Plots &amp; Regional Accountability
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-relaxed text-[#C5D1E0]">
              Every point below reflects confirmed location, plot offering, amenity, and
              advisory fundamentals backed by Annya Corporate Pvt. Ltd.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DANKUNI_WHY_CHOOSE.map((advantage, index) => (
              <article
                key={advantage.index}
                className={`dankuni-reveal-item flex flex-col justify-between gap-4 rounded-[var(--radius-xl)] border border-white/15 bg-white/[0.04] p-6 sm:p-7 ${
                  index === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[length:var(--text-caption)] font-medium">
                    <span className="font-mono text-[#9AE04F] tabular-nums">
                      {advantage.index}
                    </span>
                    <span aria-hidden="true" className="text-white/35">
                      ·
                    </span>
                    <span className="text-[#C5D1E0]">{advantage.category}</span>
                  </div>

                  <h3 className="font-display text-[length:var(--text-h3)] font-semibold text-white">
                    {advantage.title}
                  </h3>

                  <p className="text-[length:var(--text-body-sm)] leading-relaxed text-[#C5D1E0]">
                    {advantage.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
