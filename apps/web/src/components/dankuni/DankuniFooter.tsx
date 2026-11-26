import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, HEADER_NAV } from '@/config/company';
import { DANKUNI_PROJECT_PROFILE, DANKUNI_SECTION_NAV } from '@/config/dankuni-smart-city';
import { Container } from '@/components/layout/Container';
import { Divider } from '@/components/ui/Divider';
import { BrandLogo } from '@/components/navigation/BrandLogo';

export interface DankuniFooterProps {
  logoSrc?: string | null;
}

export function DankuniFooter({ logoSrc = null }: DankuniFooterProps) {
  return (
    <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Annya Corporate & Flagship Brand Block */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <BrandLogo logoSrc={logoSrc} href="/" />
            <p className="max-w-sm text-[length:var(--text-body-sm)] leading-relaxed text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--text-primary)]">
                {DANKUNI_PROJECT_PROFILE.title}
              </strong>{' '}
              is the flagship plotted residential development by {COMPANY_INFO.legalName},
              anchored in Dankuni, Hooghly alongside regional developments through{' '}
              {COMPANY_INFO.realEstateWing}.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              {COMPANY_INFO.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[length:var(--text-caption)] font-medium text-[var(--text-muted)] hover:text-[var(--brand-navy-text)] transition-colors"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Dankuni Smart City Section Links */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="font-display text-[length:var(--text-label)] font-semibold tracking-wide text-[var(--text-primary)]">
              Dankuni Smart City
            </h3>
            <ul className="flex flex-col gap-2.5">
              {DANKUNI_SECTION_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] hover:text-[var(--brand-navy-text)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Website Links */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="font-display text-[length:var(--text-label)] font-semibold tracking-wide text-[var(--text-primary)]">
              Annya Corporate
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/"
                  className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] hover:text-[var(--brand-navy-text)] transition-colors"
                >
                  Main Homepage
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] hover:text-[var(--brand-navy-text)] transition-colors"
                >
                  Other Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] hover:text-[var(--brand-navy-text)] transition-colors"
                >
                  About Annya
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] hover:text-[var(--brand-navy-text)] transition-colors"
                >
                  Corporate Contact
                </Link>
              </li>
              <li>
                <Link
                  href={HEADER_NAV.authLinks.login.href}
                  className="text-[length:var(--text-body-sm)] text-[var(--text-secondary)] hover:text-[var(--brand-navy-text)] transition-colors"
                >
                  Customer Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Offices & Direct Contact */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <h3 className="font-display text-[length:var(--text-label)] font-semibold tracking-wide text-[var(--text-primary)]">
              Offices &amp; Contact
            </h3>
            <div className="flex flex-col gap-3 text-[length:var(--text-body-sm)] text-[var(--text-secondary)]">
              {COMPANY_INFO.offices.map((office) => (
                <div key={office.title} className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-green-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{office.title}</p>
                    <p className="text-[length:var(--text-caption)] leading-relaxed text-[var(--text-muted)]">
                      {office.address}
                    </p>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-2.5 pt-1">
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--brand-navy-text)]"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
                  {COMPANY_INFO.phones.slice(0, 2).map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-[length:var(--text-body-sm)] hover:text-[var(--brand-navy-text)] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--brand-navy-text)]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[length:var(--text-body-sm)] hover:text-[var(--brand-navy-text)] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <Divider className="my-8" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[length:var(--text-caption)] text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName} All rights reserved.
          </p>
          <p>Dankuni Smart City · Dankuni, Hooghly, West Bengal – 712311</p>
        </div>
      </Container>
    </footer>
  );
}
