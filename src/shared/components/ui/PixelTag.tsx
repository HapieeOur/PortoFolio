import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

export interface PixelTagProps {
  children: ReactNode;
  cornerHighlight?: boolean;
  accent?: boolean;
  className?: string;
}

export function PixelTag({
  children,
  cornerHighlight = false,
  accent = false,
  className,
}: PixelTagProps) {
  return (
    <span
      className={cn(
        'relative inline-flex items-center gap-1.5 bingkai-piksel px-2.5 py-1.5 font-mono text-xs leading-none',
        accent
          ? '[--bingkai:var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
          : '[--bingkai:var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--ink-body)]',
        className
      )}
    >
      {cornerHighlight ? (
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 h-1.5 w-1.5 bg-[var(--accent)]"
        />
      ) : null}
      {children}
    </span>
  );
}
