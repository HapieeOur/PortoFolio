'use client';

import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { cn } from '@/shared/lib/utils';
import { ProjectMedia } from './ProjectMedia';
import { usePendulum } from './usePendulum';
import type { ProjectViewMode } from './ViewToggle';
import type { ShowcaseProject } from './types';

export const FOCUS_U = 0.78;

const normalizeUnit = (value: number) => ((value % 1) + 1) % 1;

export interface ProjectCardProps {
  project: ShowcaseProject;
  index: number;
  count: number;
  progress: MotionValue<number>;
  swayTime: MotionValue<number>;
  activeIndex: number;
  mode: ProjectViewMode;
  detailOpen: boolean;
  reducedMotion: boolean;
  registerRef: (slug: string, element: HTMLElement | null) => void;
  onSelect: (project: ShowcaseProject, element: HTMLElement | null) => void;
  entryDelay: number;
  pinsLeaving?: boolean;
}

export function ProjectCard({
  project,
  index,
  count,
  progress,
  swayTime,
  activeIndex,
  mode,
  detailOpen,
  reducedMotion,
  registerRef,
  onSelect,
  entryDelay,
  pinsLeaving = false,
}: ProjectCardProps) {
  const slotSize = 1 / count;

  // Position along the diagonal wire, derived from the shared progress value.
  const u = useTransform(progress, (value) =>
    normalizeUnit(value - index * slotSize)
  );
  const left = useTransform(u, (value) => `${92 - 74 * value}%`);
  const top = useTransform(u, (value) => `${14 + 36 * value}%`);
  const scale = useTransform(u, (value) => 0.55 + 0.42 * value);
  const z = useTransform(u, (value) => Math.round(-120 + value * 220));
  const rotateY = useTransform(u, (value) => -25 + value * 5);
  const opacity = useTransform(u, [0, 0.1, 0.82, 0.92, 1], [0, 1, 1, 0, 0]);
  const zIndex = useTransform(u, (value) => Math.round(value * 100));

  // Mass, phase and period come from the slot index inside the hook.
  const pendulumRotate = usePendulum({
    progress,
    swayTime,
    index,
    enabled: !reducedMotion,
  });

  const hoverRotate = useSpring(0, { stiffness: 260, damping: 20 });
  const hoverZ = useSpring(0, { stiffness: 260, damping: 24 });

  const distance = Math.abs(index - activeIndex);

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width - 0.5;
    hoverRotate.set(ratio * 8);
  };

  const handlePointerLeave = () => {
    hoverRotate.set(0);
    hoverZ.set(0);
  };

  if (mode === 'grid') {
    return (
      <div className="min-w-0">
        <button
          type="button"
          onClick={() => onSelect(project, null)}
          className="group block w-full cursor-pointer text-left focus-visible:outline-none"
        >
          <div
            ref={(element) => registerRef(project.slug, element)}
            className="overflow-hidden border border-[#D4CCB8] bg-[#f4efe3] p-1.5 shadow-[0_16px_32px_-20px_rgba(0,0,0,0.7)] transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-translate-y-1"
          >
            <ProjectMedia project={project} />
          </div>          <div className="mt-2.5 flex items-baseline justify-between gap-2">
            <h3 className="truncate font-pixel text-sm tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
              {project.title}
            </h3>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-[var(--accent)]" />
              {project.status}
            </span>
          </div>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
            {project.index} · {project.year}
          </p>
        </button>
      </div>
    );
  }

  return (
    <motion.div
      style={{ left, top, x: '-50%', zIndex, opacity }}
      className="pointer-events-none absolute w-[250px] xl:w-[286px]"
    >
      {/* Cards recede when the detail view opens */}
      <motion.div
        animate={{
          y: detailOpen ? 40 : 0,
          opacity: detailOpen ? 0 : 1,
          scale: detailOpen ? 0.95 : 1,
        }}
        transition={{
          duration: 0.35,
          delay: detailOpen ? Math.min(distance, 6) * 0.04 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* 3D placement along the receding wire */}
        <motion.div
          style={{
            rotateY,
            scale,
            z,
            transformOrigin: '50% 0%',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Drop-in entrance with a lightly damped spring */}
          <motion.div
            initial={{ y: -120, opacity: 0, rotateZ: index % 2 === 0 ? -6 : 6 }}
            animate={{ y: 0, opacity: 1, rotateZ: 0 }}
            transition={
              reducedMotion
                ? { duration: 0.3 }
                : {
                    type: 'spring',
                    stiffness: 120,
                    damping: 9,
                    delay: entryDelay,
                  }
            }
            style={{ transformOrigin: '50% 0%' }}
          >
            {/* Pendulum sway, pivot at the clothespin */}
            <motion.div
              style={{
                rotateZ: pendulumRotate,
                transformOrigin: '50% 0%',
                transformStyle: 'preserve-3d',
              }}
            >
              <motion.button
                type="button"
                onClick={() => onSelect(project, null)}
                onPointerEnter={() => hoverZ.set(40)}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={{ rotateZ: hoverRotate, z: hoverZ }}
                aria-label={`${project.title} — ${project.status}`}
                className="kartu-gantung group pointer-events-auto relative block w-full cursor-grab p-2 text-left focus-visible:outline-none active:cursor-grabbing"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'jepitan absolute -top-[22px] left-1/2 z-30 -translate-x-1/2 rotate-[4deg] transition-all duration-200',
                    pinsLeaving ? 'scale-50 opacity-0' : 'scale-100 opacity-100'
                  )}
                />
                <div
                  ref={(element) => registerRef(project.slug, element)}
                  className="relative overflow-hidden border border-[#D4CCB8]"
                >
                  <ProjectMedia project={project} />
                </div>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
