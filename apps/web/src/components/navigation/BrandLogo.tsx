import Image from 'next/image';
import Link from 'next/link';
import { COMPANY_INFO } from '@/config/company';
import { cn } from '@/lib/cn';

export interface BrandLogoProps {
  logoSrc?: string | null;
  href?: string;
  className?: string;
}

export function BrandLogo({
  logoSrc = null,
  href = '/',
  className,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0',
        className,
      )}
    >
      {logoSrc ? (
        <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-[var(--radius-sm)]">
          <Image
            src={logoSrc}
            alt={COMPANY_INFO.brandName}
            fill
            sizes="32px"
            referrerPolicy="no-referrer"
            className="object-contain"
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--brand-navy)] text-[var(--text-on-navy)] text-sm font-bold tracking-tight"
        >
          <span>A</span>
          <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-[1px] bg-[var(--brand-green)]" />
        </span>
      )}
      <span>{COMPANY_INFO.brandName}</span>
    </Link>
  );
}
