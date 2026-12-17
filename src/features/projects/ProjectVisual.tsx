import type { ProjectVisualKey } from '@/types/portfolio';
import { cn } from '@/shared/lib/utils';

export interface ProjectVisualProps {
  visualKey: ProjectVisualKey;
  className?: string;
}

export function ProjectVisual({ visualKey, className }: ProjectVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-inset)] p-4',
        className
      )}
    >
      {/* Subtle architectural dot/grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(var(--border-strong) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      />

      {visualKey === 'huniyuk' && <HuniYukSchematic />}
      {visualKey === 'wirapos' && <WiraPosSchematic />}
      {visualKey === 'fiber' && <FiberSchematic />}
      {visualKey === 'avms' && <AvmsSchematic />}
      {visualKey === 'spc' && <SpcSchematic />}
      {visualKey === 'promptforge' && <PromptForgeSchematic />}
    </div>
  );
}

function HuniYukSchematic() {
  return (
    <div className="relative z-10 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[10px] text-[var(--ink-primary)]">
        <span>SOLID · API</span>
        <span className="text-[var(--accent)]">VA / QRIS</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {['TENANT', 'OWNER', 'ADMIN'].map((role, idx) => (
          <div
            key={role}
            className={cn(
              'rounded-[2px] border px-1.5 py-2 text-center font-mono text-[9px]',
              idx === 0
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)]'
            )}
          >
            {role}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-[2px] border border-dashed border-[var(--border-strong)] px-2.5 py-1 font-mono text-[9px] text-[var(--ink-muted)]">
        <span>SANCTUM + RBAC</span>
        <span>FLUTTER</span>
      </div>
    </div>
  );
}

function WiraPosSchematic() {
  return (
    <div className="relative z-10 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-end justify-between gap-1.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5">
        <div className="flex items-end gap-1">
          <span className="h-3 w-2 bg-[var(--border-strong)]" />
          <span className="h-5 w-2 bg-[var(--border-strong)]" />
          <span className="h-4 w-2 bg-[var(--ink-muted)]" />
          <span className="h-7 w-2 bg-[var(--accent)]" />
          <span className="h-6 w-2 bg-[var(--ink-primary)]" />
        </div>
        <div className="text-right font-mono text-[9px]">
          <div className="text-[var(--ink-muted)]">POS METRICS</div>
          <div className="text-[var(--accent)]">TRIPAY · OAUTH</div>
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[9px] text-[var(--ink-muted)]">
        <span className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
          MYSQL AGG
        </span>
        <span className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
          NGROK TUNNEL
        </span>
      </div>
    </div>
  );
}

function FiberSchematic() {
  return (
    <div className="relative z-10 flex w-full max-w-[240px] flex-col gap-2 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 font-mono text-[9px]">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-1.5">
        <span className="text-[var(--ink-primary)]">$ show pon onu-rx</span>
        <span className="text-[var(--accent)]">READ-ONLY</span>
      </div>
      <div className="space-y-1 text-[var(--ink-muted)]">
        <div className="flex justify-between">
          <span>GPON 1/1/01</span>
          <span className="text-[var(--ink-primary)]">-18.4 dBm · OK</span>
        </div>
        <div className="flex justify-between">
          <span>GPON 1/1/02</span>
          <span className="text-[var(--accent)]">-27.9 dBm · WARN</span>
        </div>
      </div>
    </div>
  );
}

function AvmsSchematic() {
  return (
    <div className="relative z-10 flex w-full max-w-[240px] items-center justify-between gap-2">
      <div className="flex-1 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 font-mono text-[9px]">
        <div className="text-[var(--ink-muted)]">LOBBY APP</div>
        <div className="mt-1 text-[var(--ink-primary)]">CHECK-IN</div>
        <div className="mt-1 h-1 w-full bg-[var(--accent)]" />
      </div>
      <div className="font-mono text-[9px] text-[var(--accent)]">→ API →</div>
      <div className="flex-1 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 font-mono text-[9px]">
        <div className="text-[var(--ink-muted)]">ADMIN WEB</div>
        <div className="mt-1 text-[var(--ink-primary)]">LOG AUDIT</div>
        <div className="mt-1 h-1 w-full bg-[var(--border-strong)]" />
      </div>
    </div>
  );
}

function SpcSchematic() {
  return (
    <div className="relative z-10 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-2 font-mono text-[9px]">
        <span className="text-[var(--ink-primary)]">PALLET RPC</span>
        <span className="rounded-[2px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 text-[var(--accent)]">
          IDEMPOTENT
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
        <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1.5 text-[var(--ink-muted)]">
          PG · RLS
        </div>
        <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1.5 text-[var(--ink-muted)]">
          CSV / PDF
        </div>
      </div>
    </div>
  );
}

function PromptForgeSchematic() {
  return (
    <div className="relative z-10 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[9px]">
        <span className="text-[var(--ink-primary)]">6-STEP BUILDER</span>
        <span className="text-[var(--accent)]">ZOD LINT</span>
      </div>
      <div className="grid grid-cols-4 gap-1 font-mono text-[8px] text-[var(--ink-muted)]">
        {['SVM', 'RF', 'KNN', 'K-MEANS'].map((algo) => (
          <div
            key={algo}
            className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-1.5 text-center"
          >
            {algo}
          </div>
        ))}
      </div>
    </div>
  );
}
