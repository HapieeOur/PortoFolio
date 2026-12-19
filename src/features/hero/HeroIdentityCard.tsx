'use client';

import { MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { PixelTag } from '@/shared/components/ui';
import { useWibClock } from '@/shared/hooks';

export type HeroCardVariant = 'a' | 'b' | 'c';

const STACK = ['Laravel 13', 'Flutter', 'Python 3', 'PostgreSQL'];

function useHeroCardData() {
  const { language, t } = useLanguage();
  const wibClock = useWibClock();
  const [time, zone] = wibClock.split(' WIB');
  return {
    language,
    t,
    time,
    zone: zone ? `WIB${zone}` : 'WIB',
    availability: t(portfolioData.identity.availability),
    location: portfolioData.identity.location,
    monogram: portfolioData.identity.monogram,
    handle: portfolioData.identity.handle,
    fullName: portfolioData.identity.fullName,
  };
}

export function HeroIdentityCard({ variant }: { variant: HeroCardVariant }) {
  const data = useHeroCardData();

  if (variant === 'b') {
    return <TerminalCard data={data} />;
  }
  if (variant === 'c') {
    return <MetricStrip data={data} />;
  }
  return <ProfileCard data={data} />;
}

type CardData = ReturnType<typeof useHeroCardData>;

function ProfileCard({ data }: { data: CardData }) {
  return (
    <div className="bingkai-piksel bg-[var(--bg-surface)] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="font-pixel text-3xl leading-none text-[var(--ink-primary)]">
          {data.monogram}
        </span>
        <span className="bingkai-piksel bg-[var(--bg-inset)] px-2 py-1 font-silk text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
          @{data.handle}
        </span>
      </div>

      <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
        <MapPin
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>{data.location}</span>
      </p>

      <div className="mt-5 flex items-center gap-2">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
        </span>
        <span className="font-mono text-xs font-medium text-[var(--ink-primary)]">
          {data.availability}
        </span>
      </div>

      <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
        <div className="font-hero text-5xl leading-none tracking-wide text-[var(--ink-primary)]">
          {data.time}
        </div>
        <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          {data.zone}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {STACK.map((item) => (
          <PixelTag key={item}>{item}</PixelTag>
        ))}
      </div>
    </div>
  );
}

function TerminalLine({ command, value }: { command: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <span aria-hidden="true" className="text-[var(--accent)]">
          $
        </span>
        <span className="text-[var(--ink-muted)]">{command}</span>
      </div>
      <div className="pl-4 text-[var(--ink-primary)]">{value}</div>
    </div>
  );
}

function TerminalCard({ data }: { data: CardData }) {
  return (
    <div className="bingkai-piksel bg-[var(--bg-surface)]">
      <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] px-4 py-2.5">
        <span aria-hidden="true" className="flex items-center gap-1">
          <span className="h-2 w-2 border border-[var(--border-strong)]" />
          <span className="h-2 w-2 border border-[var(--border-strong)]" />
          <span className="h-2 w-2 border border-[var(--accent)] bg-[var(--accent)]" />
        </span>
        <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)]">
          vyee@portfolio
        </span>
        <span className="ml-auto font-mono text-[10px] text-[var(--ink-subtle)]">
          zsh
        </span>
      </div>

      <div className="space-y-2.5 p-4 font-mono text-[11px] leading-relaxed">
        <TerminalLine command="whoami" value={data.fullName} />
        <TerminalLine command="status" value={data.availability} />
        <TerminalLine
          command="loc && date"
          value={`${data.location} · ${data.time} ${data.zone}`}
        />
        <TerminalLine
          command="stack"
          value={STACK.join(' · ')}
        />
        <div className="flex items-center gap-1.5 pt-0.5">
          <span aria-hidden="true" className="text-[var(--accent)]">
            $
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-3 w-1.5 animate-pulse bg-[var(--accent)]"
          />
        </div>
      </div>
    </div>
  );
}

function MetricRow({
  label,
  value,
  accent,
  last,
}: {
  label: string;
  value: string;
  accent?: boolean;
  last?: boolean;
}) {
  return (
    <div className={last ? 'py-2.5' : 'border-b border-[var(--border-hairline)] py-2.5'}>
      <dt className="font-silk text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
        {label}
      </dt>
      <dd
        className={
          accent
            ? 'mt-1 font-mono text-xs text-[var(--accent)]'
            : 'mt-1 font-mono text-xs text-[var(--ink-primary)]'
        }
      >
        {value}
      </dd>
    </div>
  );
}

function MetricStrip({ data }: { data: CardData }) {
  const isEn = data.language === 'en';
  return (
    <dl className="border-y border-[var(--border-hairline)]">
      <MetricRow
        label={isEn ? 'Availability' : 'Ketersediaan'}
        value={data.availability}
        accent
      />
      <MetricRow
        label={isEn ? 'Location & time' : 'Lokasi & waktu'}
        value={`${data.location} · ${data.time} ${data.zone}`}
      />
      <MetricRow
        label={isEn ? 'Core focus' : 'Fokus utama'}
        value="Backend · Mobile · ML"
      />
      <MetricRow
        label={isEn ? 'Primary stack' : 'Stack utama'}
        value="Laravel · Flutter · Python · PostgreSQL"
        last
      />
    </dl>
  );
}
