'use client';

import { useEffect, useId, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

export interface SharpModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  ariaLabel?: string;
  children: ReactNode;
  className?: string;
}

export function SharpModal({
  isOpen,
  onClose,
  title,
  ariaLabel,
  children,
  className,
}: SharpModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={!title ? ariaLabel ?? 'Dialog' : undefined}
        data-kursor="asli"
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-[var(--ink-primary)] sm:p-8',
          className
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          {title ? (
            <h2
              id={titleId}
              className="font-pixel text-xl tracking-tight text-[var(--ink-primary)] sm:text-2xl"
            >
              {title}
            </h2>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {children}
      </motion.div>
    </div>
  );
}