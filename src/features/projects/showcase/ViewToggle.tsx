'use client';

import { Layers, LayoutGrid } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/shared/lib/utils';
import { navPillSpring } from '@/shared/motion';

export type ProjectViewMode = 'hanging' | 'grid';

const OPTIONS = [
  { key: 'hanging', label: 'Hanging', Icon: Layers },
  { key: 'grid', label: 'Grid', Icon: LayoutGrid },
] as const;

export interface ViewToggleProps {
  mode: ProjectViewMode;
  onChange: (mode: ProjectViewMode) => void;
}

export function ViewToggle({ mode, onChange }: ViewToggleProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Project view mode"
      className="inline-flex items-center rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
    >
      {OPTIONS.map(({ key, label, Icon }) => {
        const isActive = mode === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            aria-pressed={isActive}
            className={cn(
              'relative inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[2px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors duration-150',
              isActive
                ? 'text-[var(--bg-canvas)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={shouldReduceMotion ? undefined : 'viewTogglePill'}
                transition={navPillSpring}
                aria-hidden="true"
                className="absolute inset-0 rounded-[2px] bg-[var(--ink-primary)]"
              />
            ) : null}
            <Icon className="relative z-10 h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
