import type { CSSProperties } from 'react';
import type { ProjectVisualKey } from '@/types/portfolio';
import { cn } from '@/shared/lib/utils';

export interface ProjectVisualProps {
  visualKey: ProjectVisualKey;
  variant?: 'default' | 'print';
  className?: string;
}

const PRINT_SCREEN_VARS: CSSProperties = {
  ['--bg-surface' as string]: '#1E1C19',
  ['--bg-inset' as string]: '#151412',
  ['--border-hairline' as string]: '#2E2A24',
  ['--border-strong' as string]: '#464037',
  ['--ink-primary' as string]: '#EDE9E0',
  ['--ink-muted' as string]: '#9C9488',
  ['--accent' as string]: '#D4A359',
  ['--accent-soft' as string]: 'rgba(212, 163, 89, 0.15)',
  ['--accent-border' as string]: 'rgba(212, 163, 89, 0.42)',
};

const SCHEMATIC_CODES: Record<ProjectVisualKey, string> = {
  huniyuk: 'ARCH-01 // SOLID',
  wirapos: 'ARCH-02 // POS',
  fiber: 'ARCH-03 // GPON',
  avms: 'ARCH-04 // REST',
  spc: 'ARCH-05 // RPC',
  promptforge: 'ARCH-06 // ML',
  satusekolah: 'ARCH-07 // SCHOOL',
  gobite: 'ARCH-08 // ORDER',
  invenlab: 'ARCH-09 // API',
  taskmanager: 'ARCH-10 // PLAN',
  peminjamanlab: 'ARCH-11 // LAB',
};

export function ProjectVisual({
  visualKey,
  variant = 'default',
  className,
}: ProjectVisualProps) {
  const isPrint = variant === 'print';

  return (
    <div
      aria-hidden="true"
      style={isPrint ? PRINT_SCREEN_VARS : undefined}
      className={cn(
        'relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-inset)] p-4',
        isPrint && 'rounded-[1px] border border-[#D4CCB8]',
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

      {/* Corner blueprint registration ticks */}
      <span className="pointer-events-none absolute top-2 left-2 h-2 w-2 border-t border-l border-[var(--border-strong)] opacity-70" />
      <span className="pointer-events-none absolute top-2 right-2 h-2 w-2 border-t border-r border-[var(--border-strong)] opacity-70" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-b border-l border-[var(--border-strong)] opacity-70" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 border-b border-r border-[var(--border-strong)] opacity-70" />

      <span className="pointer-events-none absolute top-2 left-5 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--ink-muted)] opacity-80">
        {SCHEMATIC_CODES[visualKey]}
      </span>

      {visualKey === 'huniyuk' && <HuniYukSchematic />}
      {visualKey === 'wirapos' && <WiraPosSchematic />}
      {visualKey === 'fiber' && <FiberSchematic />}
      {visualKey === 'avms' && <AvmsSchematic />}
      {visualKey === 'spc' && <SpcSchematic />}
      {visualKey === 'promptforge' && <PromptForgeSchematic />}
      {visualKey === 'satusekolah' && <SatuSekolahSchematic />}
      {visualKey === 'gobite' && <GoBiteSchematic />}
      {visualKey === 'invenlab' && <InvenLabSchematic />}
      {visualKey === 'taskmanager' && <TaskManagerSchematic />}
      {visualKey === 'peminjamanlab' && <PeminjamanLabSchematic />}
    </div>
  );
}

function HuniYukSchematic() {
  return (
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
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
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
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
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 font-mono text-[9px]">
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
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] items-center justify-between gap-2">
      <div className="flex-1 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 font-mono text-[9px]">
        <div className="text-[var(--ink-muted)]">LOBBY APP</div>
        <div className="mt-1 text-[var(--ink-primary)]">CHECK-IN</div>
        <div className="mt-1 h-1 w-full bg-[var(--accent)]" />
      </div>
      <div className="font-mono text-[9px] text-[var(--accent)]">-&gt; API -&gt;</div>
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
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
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
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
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

function SatuSekolahSchematic() {
  return (
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[9px]">
        <span className="text-[var(--ink-primary)]">LARAVEL 13 · BLADE</span>
        <span className="text-[var(--accent)]">RBAC</span>
      </div>
      <div className="grid grid-cols-3 gap-1 font-mono text-[8px] text-[var(--ink-muted)]">
        {['ADMIN', 'GURU', 'WALAS', 'PEMBIMBING', 'SISWA', 'PKL'].map(
          (role) => (
            <div
              key={role}
              className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-1.5 text-center"
            >
              {role}
            </div>
          )
        )}
      </div>
      <div className="flex items-center justify-between rounded-[2px] border border-dashed border-[var(--border-strong)] px-2.5 py-1 font-mono text-[8px] text-[var(--ink-muted)]">
        <span>JADWAL</span>
        <span>PRESENSI</span>
        <span>PORTAL PUBLIK</span>
      </div>
    </div>
  );
}

function GoBiteSchematic() {
  return (
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[9px]">
        <span className="text-[var(--ink-primary)]">GOBITE · FLUTTER</span>
        <span className="text-[var(--accent)]">REALTIME</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 font-mono text-[8px]">
        <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-2 text-center text-[var(--ink-muted)]">
          MEJA 04
        </div>
        <div className="rounded-[2px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-2 text-center text-[var(--accent)]">
          CART
        </div>
        <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-2 text-center text-[var(--ink-muted)]">
          ORDER
        </div>
      </div>
      <div className="flex items-center justify-between rounded-[2px] border border-dashed border-[var(--border-strong)] px-2.5 py-1 font-mono text-[8px] text-[var(--ink-muted)]">
        <span>SUPABASE POSTGRES</span>
        <span>ADMIN LIVE</span>
      </div>
    </div>
  );
}

function InvenLabSchematic() {
  return (
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[9px]">
        <span className="text-[var(--ink-primary)]">REST · SANCTUM</span>
        <span className="text-[var(--accent)]">ROLE GUARD</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 font-mono text-[8px] text-[var(--ink-muted)]">
        {['ADMIN', 'PETUGAS', 'SISWA'].map((role) => (
          <div
            key={role}
            className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-1.5 text-center"
          >
            {role}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-[2px] border border-dashed border-[var(--border-strong)] px-2.5 py-1 font-mono text-[8px] text-[var(--ink-muted)]">
        <span>PINJAM -1</span>
        <span className="text-[var(--accent)]">KEMBALI +1</span>
      </div>
    </div>
  );
}

function TaskManagerSchematic() {
  return (
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[9px]">
        <span className="text-[var(--ink-primary)]">WEEKLY CALENDAR</span>
        <span className="text-[var(--accent)]">REMINDER</span>
      </div>
      <div className="grid grid-cols-7 gap-1 font-mono text-[8px] text-[var(--ink-muted)]">
        {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((day, idx) => (
          <div
            key={`${day}-${idx}`}
            className={cn(
              'rounded-[2px] border py-2 text-center',
              idx === 3
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
            )}
          >
            {day}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-[2px] border border-dashed border-[var(--border-strong)] px-2.5 py-1 font-mono text-[8px] text-[var(--ink-muted)]">
        <span>WEB BLADE</span>
        <span>API SANCTUM</span>
      </div>
    </div>
  );
}

function PeminjamanLabSchematic() {
  return (
    <div className="relative z-10 mt-2 flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[9px]">
        <span className="text-[var(--ink-primary)]">LABSYSTEM · PHP</span>
        <span className="text-[var(--accent)]">TRANSAKSI</span>
      </div>
      <div className="flex items-center justify-between gap-1 font-mono text-[8px] text-[var(--ink-muted)]">
        {['MENUNGGU', 'DISETUJUI', 'DIPINJAM', 'KEMBALI'].map(
          (status, idx) => (
            <div
              key={status}
              className={cn(
                'flex-1 rounded-[2px] border px-1 py-1.5 text-center',
                idx === 1
                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
              )}
            >
              {status}
            </div>
          )
        )}
      </div>
      <div className="flex items-center justify-between rounded-[2px] border border-dashed border-[var(--border-strong)] px-2.5 py-1 font-mono text-[8px] text-[var(--ink-muted)]">
        <span>MYSQLI PREPARED</span>
        <span>SESSION AUTH</span>
      </div>
    </div>
  );
}
