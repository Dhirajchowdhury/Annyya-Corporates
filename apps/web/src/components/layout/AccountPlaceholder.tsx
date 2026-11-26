'use client';

import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Text } from '@/components/ui/Typography';

export interface AccountPlaceholderProps {
  popoverPlacement?: 'bottom' | 'top';
  inlineNotice?: boolean;
  className?: string;
}

/**
 * Public customer account/login placeholder foundation.
 * Reserved strictly for optional future public customer features (not CRM).
 */
export function AccountPlaceholder({
  popoverPlacement = 'bottom',
  inlineNotice = false,
  className,
}: AccountPlaceholderProps) {
  const [noticeOpen, setNoticeOpen] = useState(false);

  return (
    <div className={cn('relative inline-flex flex-col items-stretch', className)}>
      <button
        type="button"
        onClick={() => setNoticeOpen((prev) => !prev)}
        aria-expanded={noticeOpen}
        aria-label="Customer account portal status"
        className={cn(
          'inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 rounded-[var(--radius-md)]',
          'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
          'text-[length:var(--text-body-sm)] font-medium whitespace-nowrap shrink-0 cursor-pointer',
          'hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] hover:bg-[var(--state-hover-bg)] transition-colors',
        )}
      >
        <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Customer Portal</span>
      </button>

      <AnimatePresence>
        {noticeOpen && (
          <motion.div
            role="dialog"
            aria-label="Customer account placeholder notice"
            initial={{ opacity: 0, y: inlineNotice ? 4 : popoverPlacement === 'top' ? -6 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: inlineNotice ? 2 : popoverPlacement === 'top' ? -4 : 4 }}
            transition={MOTION_TRANSITION.micro}
            className={cn(
              'rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4',
              inlineNotice
                ? 'mt-2 w-full'
                : cn(
                    'absolute right-0 z-50 w-72 shadow-[var(--shadow-elevated)]',
                    popoverPlacement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
                  ),
            )}
          >
            <Text variant="label" tone="primary" className="mb-1">
              Customer Account Foundation
            </Text>
            <Text variant="caption" tone="muted">
              Reserved for future public customer authentication and saved properties, subject to final scope approval.
            </Text>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
