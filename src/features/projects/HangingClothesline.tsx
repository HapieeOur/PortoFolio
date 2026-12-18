import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from 'lucide-react';
import {
  animate,
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
  type PanInfo,
} from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { PixelTag, SharpButton } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import type { ProjectItem } from '@/types/portfolio';
import { ProjectVisual } from './ProjectVisual';

export interface HangingClotheslineProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const FOCUS_U = 0.78;
const DRIFT_SPEED = 0.052; // full loop cycles per second (~19s per cycle)
const MIN_VIRTUAL_SLOTS = 6;

function normalizeUnit(value: number): number {
  return ((value % 1) + 1) % 1;
}

export function HangingClothesline({
  projects,
  onSelectProject,
}: HangingClotheslineProps) {
  const { language, t } = useLanguage();
  const shouldReduceMotion = Boolean(useReducedMotion());

  const slotCount = Math.max(MIN_VIRTUAL_SLOTS, projects.length);
  const slottedProjects = useMemo(() => {
    if (projects.length === 0) return [];
    return Array.from({ length: slotCount }, (_, idx) => ({
      slotIndex: idx,
      project: projects[idx % projects.length],
    }));
  }, [projects, slotCount]);

  const phase = useMotionValue(FOCUS_U);
  const swayTime = useMotionValue(0);
  const dragTilt = useSpring(0, { stiffness: 220, damping: 22 });

  const [isPlaying, setIsPlaying] = useState(!shouldReduceMotion);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
  const [focalSlot, setFocalSlot] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const isDraggingRef = useRef(false);
  const isSteppingRef = useRef(false);
  const dragDistanceRef = useRef(0);
  const focalSlotRef = useRef(0);
  const phaseAnimRef = useRef<ReturnType<typeof animate> | null>(null);

  // Sync play state when OS reduced-motion setting changes
  useEffect(() => {
    setIsPlaying(!shouldReduceMotion);
  }, [shouldReduceMotion]);

  // Reset phase & focus cleanly when the filtered project list changes
  useEffect(() => {
    phaseAnimRef.current?.stop();
    isSteppingRef.current = false;
    phase.set(FOCUS_U);
    setHoveredSlot(null);
    focalSlotRef.current = 0;
    setFocalSlot(0);
    setMobileIndex(0);
  }, [projects, phase]);

  // Continuous Framer Motion animation frame loop for seamless clothesline drift & pendulum sway
  useAnimationFrame((time, delta) => {
    if (!shouldReduceMotion) {
      swayTime.set(time / 1000);
    }

    if (
      isPlaying &&
      hoveredSlot === null &&
      !isDraggingRef.current &&
      !isSteppingRef.current &&
      !shouldReduceMotion &&
      projects.length > 0
    ) {
      const nextPhase = phase.get() + (delta / 1000) * DRIFT_SPEED;
      phase.set(nextPhase);
    }

    if (projects.length === 0) return;

    // Track the front-most fully visible card (highest u before exit fadeout) so the left panel matches the unoccluded card
    const currentPhase = phase.get();
    let bestSlot = 0;
    let bestU = -1;

    for (let i = 0; i < slotCount; i += 1) {
      const u = normalizeUnit(currentPhase - i / slotCount);
      if (u <= 0.82 && u > bestU) {
        bestU = u;
        bestSlot = i;
      }
    }

    if (bestSlot !== focalSlotRef.current) {
      focalSlotRef.current = bestSlot;
      setFocalSlot(bestSlot);
    }
  });

  const activeSlot = hoveredSlot !== null ? hoveredSlot : focalSlot;
  const activeProject =
    projects.length > 0 ? projects[activeSlot % projects.length] : null;
  const mobileProject =
    projects.length > 0 ? projects[mobileIndex % projects.length] : null;

  const stepClothesline = useCallback(
    (direction: 1 | -1) => {
      if (projects.length === 0) return;
      phaseAnimRef.current?.stop();

      const currentPhase = phase.get();
      const step = 1 / slotCount;
      const currentSlotFloat = (currentPhase - FOCUS_U) / step;
      const targetSlot =
        direction === 1
          ? Math.floor(currentSlotFloat + 0.15) + 1
          : Math.ceil(currentSlotFloat - 0.15) - 1;
      const targetPhase = FOCUS_U + targetSlot * step;

      if (shouldReduceMotion) {
        phase.set(targetPhase);
        return;
      }

      dragTilt.set(direction * -2.8);
      isSteppingRef.current = true;
      phaseAnimRef.current = animate(phase, targetPhase, {
        duration: 0.62,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          isSteppingRef.current = false;
          dragTilt.set(0);
        },
        onStop: () => {
          isSteppingRef.current = false;
        },
      });
    },
    [projects.length, phase, slotCount, shouldReduceMotion, dragTilt]
  );

  const handlePanStart = useCallback(() => {
    phaseAnimRef.current?.stop();
    isSteppingRef.current = false;
    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
  }, []);

  const handlePan = useCallback(
    (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
      dragDistanceRef.current += Math.abs(info.delta.x) + Math.abs(info.delta.y);
      // Dragging left moves cards forward down-left along the diagonal wire
      phase.set(phase.get() - info.delta.x * 0.00095);
      if (!shouldReduceMotion) {
        const clampedTilt = Math.max(-6, Math.min(6, info.velocity.x * 0.006));
        dragTilt.set(clampedTilt);
      }
    },
    [phase, dragTilt, shouldReduceMotion]
  );

  const handlePanEnd = useCallback(() => {
    isDraggingRef.current = false;
    dragTilt.set(0);
  }, [dragTilt]);

  const handleWheel = useCallback(
    (event: React.WheelEvent<HTMLDivElement>) => {
      // Only scrub on horizontal trackpad swipes so normal vertical scroll stays untouched
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 2) {
        event.preventDefault();
        phaseAnimRef.current?.stop();
        phase.set(phase.get() + event.deltaX * 0.00045);
      }
    },
    [phase]
  );

  const stepMobile = useCallback(
    (direction: 1 | -1) => {
      if (projects.length === 0) return;
      setMobileIndex(
        (prev) => (prev + direction + projects.length) % projects.length
      );
    },
    [projects.length]
  );

  if (!activeProject || !mobileProject) {
    return (
      <div className="mt-10 bingkai-piksel bg-[var(--bg-surface)] p-8 text-center font-mono text-xs text-[var(--ink-muted)]">
        {language === 'en'
          ? 'No projects match this filter.'
          : 'Tidak ada proyek yang sesuai filter ini.'}
      </div>
    );
  }

  const countLabel =
    language === 'en'
      ? `${projects.length} PROJECTS`
      : `${projects.length} PROYEK`;

  const statusLabel =
    hoveredSlot !== null
      ? language === 'en'
        ? 'INSPECTING'
        : 'INSPEKSI'
      : isPlaying && !shouldReduceMotion
        ? language === 'en'
          ? 'LOOPING'
          : 'BERPUTAR'
        : language === 'en'
          ? 'PAUSED'
          : 'JEDA';

  return (
    <div className="mt-8">
      {/* Desktop Diagonal 3D Hanging Clothesline Stage */}
      <div className="relative hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* Left Pinned Editorial Panel */}
        <div className="relative z-20 lg:col-span-4 lg:w-[370px] xl:w-[400px]">
          <div className="bingkai-piksel bg-[var(--bg-surface)] p-6">
            {/* Top Counter & Tactile Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <div className="space-y-1">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  {countLabel}
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'inline-block h-1.5 w-1.5',
                      isPlaying && hoveredSlot === null && !shouldReduceMotion
                        ? 'bg-[var(--accent)]'
                        : 'bg-[var(--ink-muted)]'
                    )}
                  />
                  <span>{statusLabel}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepClothesline(-1)}
                  aria-label={
                    language === 'en' ? 'Previous project' : 'Proyek sebelumnya'
                  }
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center bingkai-piksel bg-[var(--bg-inset)] text-[var(--ink-primary)] hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  disabled={shouldReduceMotion}
                  aria-label={
                    isPlaying
                      ? language === 'en'
                        ? 'Pause clothesline loop'
                        : 'Jeda putaran jemuran'
                      : language === 'en'
                        ? 'Play clothesline loop'
                        : 'Putar jemuran'
                  }
                  aria-pressed={!isPlaying}
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center bingkai-piksel bg-[var(--bg-inset)] text-[var(--ink-primary)] hover:[--bingkai:var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {isPlaying && !shouldReduceMotion ? (
                    <Pause className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => stepClothesline(1)}
                  aria-label={
                    language === 'en' ? 'Next project' : 'Proyek berikutnya'
                  }
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center bingkai-piksel bg-[var(--bg-inset)] text-[var(--ink-primary)] hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Live Synced Active Project Readout */}
            <div className="pt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 bg-[var(--accent)]"
                      />
                      {activeProject.statusCode}
                    </span>
                    <span className="text-[var(--ink-muted)]">
                      {activeProject.year}
                    </span>
                  </div>

                  <h3 className="font-pixel text-2xl leading-[1.12] tracking-tight text-[var(--ink-primary)]">
                    {activeProject.title}
                  </h3>

                  <p className="min-h-[84px] text-sm leading-relaxed text-[var(--ink-body)]">
                    {t(activeProject.summary)}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tech.slice(0, 3).map((techItem) => (
                      <PixelTag key={techItem}>{techItem}</PixelTag>
                    ))}
                  </div>

                  <div className="pt-2">
                    <SharpButton
                      variant="primary"
                      size="md"
                      onClick={() => onSelectProject(activeProject)}
                      className="w-full justify-between"
                    >
                      <span>{t(portfolioData.uiCopy.projects.inspectButton)}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </SharpButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {language === 'en'
              ? 'Hover card to inspect · Drag stage to scrub'
              : 'Arahkan kursor untuk inspeksi · Geser panggung'}
          </p>
        </div>

        {/* Right Diagonal 3D Perspective Stage */}
        <motion.div
          onPanStart={handlePanStart}
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          onWheel={handleWheel}
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 97%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 97%, transparent 100%)',
          }}
          className="clothesline-stage relative h-[560px] overflow-hidden select-none touch-pan-y lg:col-span-8 xl:h-[600px]"
          aria-label={
            language === 'en'
              ? '3D hanging clothesline project gallery'
              : 'Galeri proyek jemuran 3D'
          }
        >
          {/* Ambient Depth Backdrop Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 54% 48%, var(--accent-soft) 0%, transparent 72%)',
            }}
          />

          {/* Diagonal Taut Clothesline Wire (collinear with (92%,14%) -> (18%,50%) card anchor track) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 580"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          >
            <defs>
              <linearGradient
                id="clotheslineWireGrad"
                x1="0%"
                y1="100%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#5E564B" stopOpacity="0.2" />
                <stop offset="16%" stopColor="#A89F8E" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#EFE8D8" stopOpacity="0.98" />
                <stop offset="88%" stopColor="#8F8678" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#5E564B" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            {/* Subtle wire shadow */}
            <line
              x1="-40"
              y1="356.08"
              x2="1040"
              y2="51.34"
              stroke="rgba(0, 0, 0, 0.45)"
              strokeWidth="4"
              vectorEffect="non-scaling-stroke"
            />
            {/* Metallic cord highlight */}
            <line
              x1="-40"
              y1="352.08"
              x2="1040"
              y2="47.34"
              stroke="url(#clotheslineWireGrad)"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Hanging Archival Cards on Virtual 6-Slot Ring */}
          {slottedProjects.map(({ slotIndex, project }) => (
            <ClotheslineCard
              key={`${project.id}-slot-${slotIndex}`}
              slotIndex={slotIndex}
              slotCount={slotCount}
              project={project}
              phase={phase}
              swayTime={swayTime}
              dragTilt={dragTilt}
              isHovered={hoveredSlot === slotIndex}
              isActiveFocus={activeSlot === slotIndex}
              shouldReduceMotion={shouldReduceMotion}
              onHoverStart={() => setHoveredSlot(slotIndex)}
              onHoverEnd={() =>
                setHoveredSlot((prev) => (prev === slotIndex ? null : prev))
              }
              onSelect={() => {
                if (dragDistanceRef.current > 8) return;
                onSelectProject(project);
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Mobile & Tablet (< lg) Zero-Overflow Single-Focus Hanging Carousel */}
      <div className="lg:hidden">
        <div className="relative overflow-hidden pt-6">
          {/* Horizontal Clothesline Wire */}
          <div
            aria-hidden="true"
            className="clothesline-wire pointer-events-none absolute inset-x-0 top-5 z-10"
          />

          <motion.div
            onPanEnd={(_e, info) => {
              if (info.offset.x < -40) stepMobile(1);
              else if (info.offset.x > 40) stepMobile(-1);
            }}
            className="mx-auto max-w-[330px] touch-pan-y"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileProject.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -18 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative pt-4"
              >
                {/* 2 Wooden Clothespins clipping onto the wire */}
                <span
                  aria-hidden="true"
                  className="jepitan absolute -top-[14px] left-[24%] z-20 -rotate-3"
                />
                <span
                  aria-hidden="true"
                  className="jepitan absolute -top-[14px] right-[24%] z-20 rotate-3"
                />

                <button
                  type="button"
                  data-kursor="lewati"
                  onClick={() => onSelectProject(mobileProject)}
                  className="kartu-gantung block w-full cursor-pointer p-3 text-left focus-visible:outline-none"
                >
                  <ProjectVisual
                    visualKey={mobileProject.visualKey}
                    variant="print"
                  />
                  <div className="px-0.5 pt-3 pb-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate font-pixel text-lg tracking-tight text-[#141311]">
                        {mobileProject.title}
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#9A6820]">
                        <span
                          aria-hidden="true"
                          className="inline-block h-1.5 w-1.5 bg-[#B47E2C]"
                        />
                        {mobileProject.statusCode}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#6B665D]">
                      <span>{t(mobileProject.role)}</span>
                      <span>{mobileProject.year}</span>
                    </div>
                  </div>
                </button>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Mobile Controls + Active Project Details */}
        <div className="mt-6 bingkai-piksel bg-[var(--bg-surface)] p-5">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {String((mobileIndex % projects.length) + 1).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepMobile(-1)}
                aria-label={
                  language === 'en' ? 'Previous project' : 'Proyek sebelumnya'
                }
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center bingkai-piksel bg-[var(--bg-inset)] text-[var(--ink-primary)] hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepMobile(1)}
                aria-label={
                  language === 'en' ? 'Next project' : 'Proyek berikutnya'
                }
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center bingkai-piksel bg-[var(--bg-inset)] text-[var(--ink-primary)] hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-body)]">
            {t(mobileProject.summary)}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {mobileProject.tech.slice(0, 3).map((techItem) => (
              <PixelTag key={techItem}>{techItem}</PixelTag>
            ))}
          </div>

          <div className="mt-5">
            <SharpButton
              variant="primary"
              size="md"
              onClick={() => onSelectProject(mobileProject)}
              className="w-full justify-between"
            >
              <span>{t(portfolioData.uiCopy.projects.inspectButton)}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </SharpButton>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ClotheslineCardProps {
  slotIndex: number;
  slotCount: number;
  project: ProjectItem;
  phase: MotionValue<number>;
  swayTime: MotionValue<number>;
  dragTilt: MotionValue<number>;
  isHovered: boolean;
  isActiveFocus: boolean;
  shouldReduceMotion: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}

function ClotheslineCard({
  slotIndex,
  slotCount,
  project,
  phase,
  swayTime,
  dragTilt,
  isHovered,
  isActiveFocus,
  shouldReduceMotion,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: ClotheslineCardProps) {
  const { t } = useLanguage();

  // Normalized phase u in [0, 1) with seamless modular wrap
  const u = useTransform(phase, (p) => normalizeUnit(p - slotIndex / slotCount));

  // Collinear wire path from upper-right (92%, 14%) to lower-left (18%, 50%)
  const left = useTransform(u, (val) => `${92 - 74 * val}%`);
  const top = useTransform(u, (val) => `${14 + 36 * val}%`);
  const baseScale = useTransform(u, (val) => 0.7 + 0.34 * val);
  const opacity = useTransform(u, [0, 0.12, 0.8, 0.92, 1], [0, 1, 1, 0, 0]);
  const baseZIndex = useTransform(u, (val) => Math.round(val * 100));

  // Smooth spring response for hover elevation & straightening
  const hoverProgress = useSpring(isHovered ? 1 : 0, {
    stiffness: 260,
    damping: 26,
  });

  useEffect(() => {
    hoverProgress.set(isHovered ? 1 : 0);
  }, [isHovered, hoverProgress]);

  const scale = useTransform(
    [baseScale, hoverProgress],
    ([b, hp]) => (b as number) * (1 + (hp as number) * 0.05)
  );
  const liftY = useTransform(hoverProgress, [0, 1], [0, -8]);
  const rotateY = useTransform(hoverProgress, [0, 1], [-18, -5]);
  const rotateZ = useTransform(
    [swayTime, dragTilt, hoverProgress],
    ([timeSec, tilt, hp]) => {
      const hoverVal = hp as number;
      const baseTilt = -9 * (1 - hoverVal * 0.55);
      if (shouldReduceMotion) {
        return baseTilt;
      }
      const sway =
        Math.sin((timeSec as number) * 1.45 + slotIndex * 1.15) *
        1.5 *
        (1 - hoverVal * 0.8);
      return baseTilt + sway + (tilt as number) * (1 - hoverVal * 0.5);
    }
  );

  return (
    <motion.div
      style={{
        left,
        top,
        x: '-50%',
        opacity,
        zIndex: isHovered ? 150 : baseZIndex,
      }}
      className="pointer-events-none absolute w-[256px] xl:w-[278px]"
    >
      <motion.div
        data-kursor="lewati"
        onHoverStart={onHoverStart}
        onHoverEnd={onHoverEnd}
        style={{
          y: liftY,
          scale,
          rotateY,
          rotateZ,
          transformPerspective: 860,
          transformOrigin: '50% 0%',
        }}
        className="pointer-events-auto relative pt-2.5"
      >
        {/* Two Pure CSS 3D Wooden Clothespins clipping onto the diagonal wire */}
        <span
          aria-hidden="true"
          className="jepitan absolute -top-[10px] left-[28%] z-30 rotate-[3deg]"
        />
        <span
          aria-hidden="true"
          className="jepitan absolute -top-[21px] right-[28%] z-30 rotate-[6deg]"
        />

        <button
          type="button"
          data-kursor="lewati"
          data-fokus={isActiveFocus ? 'true' : 'false'}
          onClick={onSelect}
          aria-label={`${project.title} — ${t(project.role)}`}
          className="kartu-gantung block w-full cursor-pointer p-2.5 pb-3 text-left focus-visible:outline-none"
        >
          <ProjectVisual visualKey={project.visualKey} variant="print" />

          <div className="px-0.5 pt-2.5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="truncate font-pixel text-[15px] leading-tight tracking-tight text-[#141311]">
                {project.title}
              </h4>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#9A6820]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 bg-[#B47E2C]"
                />
                {project.statusCode}
              </span>
            </div>

            <div className="mt-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[#6B665D]">
              <span className="truncate">{t(project.role)}</span>
              <span className="shrink-0 pl-2">{project.year}</span>
            </div>
          </div>
        </button>
      </motion.div>
    </motion.div>
  );
}
