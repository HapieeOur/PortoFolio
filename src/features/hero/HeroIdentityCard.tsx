'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { PixelTag } from '@/shared/components/ui';
import { useWibClock } from '@/shared/hooks';
import { cn } from '@/shared/lib/utils';

const STACK = ['Laravel 13', 'Flutter', 'Python 3', 'PostgreSQL'];

type MarkVariant = '1' | '2' | '3';
const MARK_VARIANTS: MarkVariant[] = ['1', '2', '3'];

function MonogramMark({ variant }: { variant: MarkVariant }) {
  if (variant === '2') {
    return (
      <span
        aria-hidden="true"
        className="font-hero text-[32px] leading-[0.72] tracking-[0.08em] text-[var(--ink-primary)]"
      >
        <span className="block">V</span>
        <span className="block">Y</span>
      </span>
    );
  }

  if (variant === '3') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex items-baseline gap-1.5 font-hero text-4xl leading-none text-[var(--ink-primary)]"
      >
        VY
        <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="bingkai-piksel inline-flex items-center justify-center bg-[var(--accent)] px-2.5 py-1.5 font-pixel text-xl leading-none text-[#121110]"
    >
      VY
    </span>
  );
}

export function HeroIdentityCard() {
  const { t } = useLanguage();
  const wibClock = useWibClock();
  const [time, zone] = wibClock.split(' WIB');
  const [markVariant, setMarkVariant] = useState<MarkVariant>('1');

  return (
    <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <MonogramMark variant={markVariant} />
        <span className="bingkai-piksel bg-[var(--bg-inset)] px-2 py-1 font-silk text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
          @{portfolioData.identity.handle}
        </span>
      </div>

      <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
        <MapPin
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>{portfolioData.identity.location}</span>
      </p>

      <div className="mt-5 flex items-center gap-2">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
        </span>
        <span className="font-mono text-xs font-medium text-[var(--ink-primary)]">
          {t(portfolioData.identity.availability)}
        </span>
      </div>

      <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
        <div className="font-hero text-5xl leading-none tracking-wide text-[var(--ink-primary)]">
          {time}
        </div>
        <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          {zone ? `WIB${zone}` : 'WIB'}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {STACK.map((item) => (
          <PixelTag key={item}>{item}</PixelTag>
        ))}
      </div>

      {/* Temporary monogram preview switcher, remove once a mark is picked */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
          Mark preview
        </span>
        <div role="group" aria-label="Monogram preview" className="flex items-center gap-1">
          {MARK_VARIANTS.map((variant) => (
            <button
              key={variant}
              type="button"
              onClick={() => setMarkVariant(variant)}
              aria-pressed={markVariant === variant}
              className={cn(
                'inline-flex h-7 w-7 cursor-pointer items-center justify-center border font-mono text-[10px] transition-colors duration-150',
                markVariant === variant
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              )}
            >
              {variant}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
