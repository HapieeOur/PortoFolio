import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

export interface SectionBadgeProps {
  indexLabel: string;
  title: string;
  rightSlot?: ReactNode;
  id?: string;
  className?: string;
}

export function SectionBadge({
  indexLabel,
  title,
  rightSlot,
  id,
  className,
}: SectionBadgeProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-4',
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center justify-center bingkai-piksel [--bingkai:var(--ink-primary)] bg-[var(--ink-primary)] px-2.5 py-1 font-silk text-xs tracking-[0.04em] text-[var(--bg-canvas)]">
          {indexLabel}
        </span>
        <h2
          id={id}
          className="font-pixel text-[length:var(--text-section)] leading-[1.05] tracking-tight text-[var(--ink-primary)]"
        >
          {title}
        </h2>
      </div>
      {rightSlot ? (
        <div className="flex items-center gap-2">{rightSlot}</div>
      ) : null}
    </div>
  );
}
