'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useVelocity,
  type PanInfo,
} from 'motion/react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PixelTag, SectionBadge, SharpButton } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import { navPillSpring } from '@/shared/motion';
import { Clothesline } from './Clothesline';
import { FOCUS_U, ProjectCard } from './ProjectCard';
import { ProjectDetail, type DetailStage } from './ProjectDetail';
import { ProjectMedia } from './ProjectMedia';
import { ViewToggle, type ProjectViewMode } from './ViewToggle';
import { getShowcaseProject, showcaseCount, showcaseProjects } from './data';
import type { ShowcaseProject } from './types';

const VIEW_STORAGE_KEY = 'vyee-projects-view';
const SLOT_LIMIT = 7;

// Tunables for the hanging mode.
const AUTO_SPEED = 0.04; // ring units per second (~3.5s per card at 7 slots)
const RESUME_DELAY = 1700; // ms of inactivity before autoplay eases back in
const AUTO_EASE_MS = 700; // ms to ramp autoplay from 0 to full speed
const PERSPECTIVE = 900; // px, closer camera for the oversized cards
const ACTIVE_HYSTERESIS = 0.02; // u margin before the active card can change
const ACTIVE_DEBOUNCE_MS = 160; // minimum ms between active card changes

type TagFilter = 'all' | 'backend' | 'mobile' | 'ml' | 'automation';

const TAG_OPTIONS: { key: TagFilter; label: { en: string; id: string } }[] = [
  { key: 'all', label: { en: 'All', id: 'Semua' } },
  { key: 'backend', label: { en: 'Backend', id: 'Backend' } },
  { key: 'mobile', label: { en: 'Mobile', id: 'Mobile' } },
  { key: 'ml', label: { en: 'ML', id: 'ML' } },
  { key: 'automation', label: { en: 'Automation', id: 'Otomasi' } },
];

interface DetailState {
  slug: string;
  stage: DetailStage;
  /** Screen rect of the card when the detail was opened from the line. */
  rect: DOMRect | null;
}

interface FlightState {
  project: ShowcaseProject;
  from: DOMRect;
  to: DOMRect;
}

export interface ProjectsSceneProps {
  initialSlug?: string;
}

const normalizeUnit = (value: number) => ((value % 1) + 1) % 1;

export function ProjectsScene({ initialSlug }: ProjectsSceneProps) {
  const { language, t } = useLanguage();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isEn = language === 'en';

  const rawProgress = useMotionValue(FOCUS_U);
  const progress = useSpring(rawProgress, {
    stiffness: 120,
    damping: 20,
    mass: 0.6,
  });
  // One shared velocity spring instead of one per card.
  const progressVelocity = useVelocity(progress);
  const smoothedVelocity = useSpring(progressVelocity, {
    stiffness: 90,
    damping: 18,
  });
  const swayTime = useMotionValue(0);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const [inView, setInView] = useState(true);

  // The ring renders at most SLOT_LIMIT cards; slots recycle projects when
  // they wrap around at the back of the line, where they are invisible.
  const slotCount = Math.min(showcaseCount, SLOT_LIMIT);
  const [slotProjects, setSlotProjects] = useState<ShowcaseProject[]>(() =>
    showcaseProjects.slice(0, slotCount)
  );
  const slotProjectsRef = useRef(slotProjects);
  slotProjectsRef.current = slotProjects;
  const lastU = useRef<number[]>([]);
  const nextProject = useRef(slotCount);

  const [activeSlot, setActiveSlot] = useState(0);
  const activeSlotRef = useRef(0);
  const lastActiveChange = useRef(0);

  // Autoplay bookkeeping: weight ramps up after idle, drops to zero instantly
  // on any manual input.
  const lastInteractionRef = useRef(0);
  const autoplayWeightRef = useRef(0);
  const momentumRef = useRef<ReturnType<typeof animate> | null>(null);

  const noteInteraction = useCallback(() => {
    lastInteractionRef.current = performance.now();
    autoplayWeightRef.current = 0;
    momentumRef.current?.stop();
  }, []);

  const [mode, setMode] = useState<ProjectViewMode>('hanging');
  const [pinsLeaving, setPinsLeaving] = useState(false);
  const [tagFilter, setTagFilter] = useState<TagFilter>('all');

  const filteredProjects = useMemo(() => {
    if (tagFilter === 'all') return showcaseProjects;
    return showcaseProjects.filter((project) =>
      project.tags.includes(tagFilter)
    );
  }, [tagFilter]);

  const [detail, setDetail] = useState<DetailState | null>(
    initialSlug && getShowcaseProject(initialSlug)
      ? { slug: initialSlug, stage: 'open', rect: null }
      : null
  );
  const [flight, setFlight] = useState<FlightState | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef(new Map<string, HTMLElement>());
  const pendingRects = useRef<Map<string, DOMRect> | null>(null);
  const dragDistanceRef = useRef(0);

  const detailProject = detail ? getShowcaseProject(detail.slug) : undefined;
  const activeProject = slotProjects[activeSlot] ?? showcaseProjects[0];
  const activeProjectIndex = showcaseProjects.findIndex(
    (project) => project.slug === activeProject.slug
  );

  // Shared clock for the idle sway (sampled at 20fps) plus the autoplay drift.
  const lastSwayTick = useRef(-1);
  useAnimationFrame((time, delta) => {
    if (!shouldReduceMotion && inView) {
      const tick = Math.floor(time / 50);
      if (tick !== lastSwayTick.current) {
        lastSwayTick.current = tick;
        swayTime.set(time / 1000);
      }
    }

    const canAuto =
      !shouldReduceMotion &&
      inView &&
      mode === 'hanging' &&
      !detail &&
      document.visibilityState === 'visible';

    if (!canAuto) {
      autoplayWeightRef.current = 0;
      return;
    }

    const idleFor = performance.now() - lastInteractionRef.current;
    if (idleFor > RESUME_DELAY) {
      autoplayWeightRef.current = Math.min(
        1,
        autoplayWeightRef.current + delta / AUTO_EASE_MS
      );
    } else {
      autoplayWeightRef.current = 0;
    }

    if (autoplayWeightRef.current > 0) {
      rawProgress.set(
        rawProgress.get() +
          AUTO_SPEED * autoplayWeightRef.current * (delta / 1000)
      );
    }
  });

  // Pixel-based card placement needs the measured stage size; the same node
  // is watched so the 3D scene pauses when it scrolls out of view.
  useLayoutEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const measure = () =>
      setStageSize({ width: node.clientWidth, height: node.clientHeight });
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(node);
    const viewObserver = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    viewObserver.observe(node);
    return () => {
      resizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [mode]);

  // The card closest to the focus point is active; slots recycle their
  // project when they wrap around at the invisible back of the line.
  useMotionValueEvent(progress, 'change', (value) => {
    const uList = Array.from({ length: slotCount }, (_, slot) =>
      normalizeUnit(value - slot / slotCount)
    );

    let bestSlot = 0;
    let bestDiff = Infinity;
    uList.forEach((u, slot) => {
      const diff = Math.abs(u - FOCUS_U);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestSlot = slot;
      }
    });

    if (bestSlot !== activeSlotRef.current) {
      const currentDiff = Math.abs(
        normalizeUnit(value - activeSlotRef.current / slotCount) - FOCUS_U
      );
      const now = performance.now();
      if (
        bestDiff < currentDiff - ACTIVE_HYSTERESIS &&
        now - lastActiveChange.current > ACTIVE_DEBOUNCE_MS
      ) {
        lastActiveChange.current = now;
        activeSlotRef.current = bestSlot;
        setActiveSlot(bestSlot);
      }
    }

    const next = [...slotProjectsRef.current];
    let changed = false;
    uList.forEach((u, slot) => {
      const previous = lastU.current[slot];
      if (previous !== undefined && u < previous - 0.5) {
        next[slot] = showcaseProjects[nextProject.current % showcaseCount];
        nextProject.current += 1;
        changed = true;
      }
      lastU.current[slot] = u;
    });

    if (changed) {
      setSlotProjects(next);
    }
  });

  const registerRef = useCallback((slug: string, element: HTMLElement | null) => {
    if (element) {
      cardRefs.current.set(slug, element);
    } else {
      cardRefs.current.delete(slug);
    }
  }, []);

  // Restore the last view mode without animating on first load. Mobile
  // starts in grid because the 3D line is heavy there.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(VIEW_STORAGE_KEY);
      if (stored === 'grid' || stored === 'hanging') {
        setMode(stored);
        return;
      }
    } catch {
      // Ignore storage errors
    }
    if (window.matchMedia('(max-width: 767px)').matches) {
      setMode('grid');
    }
  }, []);

  // Wheel navigation needs a non-passive listener to keep page scroll intact
  // outside the stage.
  useEffect(() => {
    const node = stageRef.current;
    if (!node || mode !== 'hanging' || detail) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      noteInteraction();
      rawProgress.set(
        rawProgress.get() + (event.deltaY + event.deltaX) * 0.0004
      );
    };

    node.addEventListener('wheel', handleWheel, { passive: false });
    return () => node.removeEventListener('wheel', handleWheel);
  }, [mode, detail, rawProgress, noteInteraction]);

  const handlePanStart = useCallback(() => {
    noteInteraction();
    dragDistanceRef.current = 0;
  }, [noteInteraction]);

  const handlePan = useCallback(
    (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
      noteInteraction();
      dragDistanceRef.current += Math.abs(info.delta.x) + Math.abs(info.delta.y);
      rawProgress.set(rawProgress.get() - info.delta.x * 0.00095);
    },
    [rawProgress, noteInteraction]
  );

  const handlePanEnd = useCallback(
    (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
      noteInteraction();
      // Carry the release velocity into a short coast before autoplay resumes.
      const momentum = -info.velocity.x * 0.00035;
      if (Math.abs(momentum) > 0.004) {
        momentumRef.current?.stop();
        momentumRef.current = animate(
          rawProgress,
          rawProgress.get() + momentum,
          { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
        );
      }
      // Clear after the synthetic click that follows pointerup so a drag does
      // not also open the card.
      window.setTimeout(() => {
        dragDistanceRef.current = 0;
      }, 0);
    },
    [rawProgress, noteInteraction]
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (mode !== 'hanging') return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        noteInteraction();
        rawProgress.set(rawProgress.get() + 1 / slotCount);
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        noteInteraction();
        rawProgress.set(rawProgress.get() - 1 / slotCount);
      }
    },
    [mode, rawProgress, slotCount, noteInteraction]
  );

  const switchMode = useCallback(
    (next: ProjectViewMode) => {
      if (next === mode) return;

      try {
        window.localStorage.setItem(VIEW_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }

      if (next === 'grid' && !shouldReduceMotion) {
        pendingRects.current = new Map(
          [...cardRefs.current].map(([slug, element]) => [
            slug,
            element.getBoundingClientRect(),
          ])
        );
        setPinsLeaving(true);
        window.setTimeout(() => {
          setMode('grid');
          setPinsLeaving(false);
        }, 200);
        return;
      }

      setMode(next);
    },
    [mode, shouldReduceMotion]
  );

  // FLIP: after the grid mounts, animate each card from its old line rect.
  useLayoutEffect(() => {
    if (mode !== 'grid' || !pendingRects.current) return;
    const rects = pendingRects.current;
    pendingRects.current = null;
    const activeSlug = slotProjectsRef.current[activeSlotRef.current]?.slug;
    const active = showcaseProjects.findIndex(
      (project) => project.slug === activeSlug
    );

    showcaseProjects.forEach((project, index) => {
      const element = cardRefs.current.get(project.slug);
      const from = rects.get(project.slug);
      if (!element || !from) return;
      const to = element.getBoundingClientRect();
      if (!to.width || !to.height) return;

      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      const scaleX = from.width / to.width;
      const scaleY = from.height / to.height;

      animate(
        element,
        { x: [dx, 0], y: [dy, 0], scaleX: [scaleX, 1], scaleY: [scaleY, 1] },
        {
          type: 'spring',
          stiffness: 140,
          damping: 18,
          delay: Math.abs(index - active) * 0.04,
        }
      );
    });
  }, [mode]);

  const openDetail = useCallback(
    (project: ShowcaseProject, element: HTMLElement | null) => {
      if (dragDistanceRef.current > 8) return;
      const target = element ?? cardRefs.current.get(project.slug) ?? null;
      const rect = target?.getBoundingClientRect() ?? null;
      setDetail({ slug: project.slug, stage: 'entering', rect });
      window.history.pushState(null, '', `/projects/${project.slug}`);
    },
    []
  );

  const closeDetail = useCallback(() => {
    setDetail((current) =>
      current ? { ...current, stage: 'closing' } : current
    );

    window.setTimeout(() => {
      const media = mediaRef.current?.getBoundingClientRect() ?? null;
      const card = detail
        ? cardRefs.current.get(detail.slug)?.getBoundingClientRect() ?? null
        : null;
      const project = detail ? getShowcaseProject(detail.slug) : undefined;

      if (media && card && project && !shouldReduceMotion) {
        setFlight({ project, from: media, to: card });
      }
      setDetail(null);
      window.history.pushState(null, '', '/projects');
    }, 240);
  }, [detail, shouldReduceMotion]);

  // Measure the detail media once it mounts, then fly the card clone into it.
  useLayoutEffect(() => {
    if (!detail || detail.stage !== 'entering' || !detail.rect) return;
    const target = mediaRef.current?.getBoundingClientRect();
    const project = getShowcaseProject(detail.slug);
    if (!target || !project) return;
    setFlight({ project, from: detail.rect, to: target });
  }, [detail]);

  const handleFlightDone = useCallback(() => {
    setFlight(null);
    setDetail((current) =>
      current ? { ...current, stage: 'open' } : current
    );
  }, []);

  const handleReturnDone = useCallback(() => {
    setFlight(null);
  }, []);

  return (
    <section
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1360px] px-6 pb-24 pt-28 sm:px-10 lg:px-12 lg:pt-32"
    >
      <SectionBadge
        id="projects-heading"
        indexLabel="02"
        title={isEn ? 'Projects' : 'Proyek'}
        rightSlot={
          <ViewToggle mode={mode} onChange={switchMode} />
        }
      />

      <div className="mt-3 flex flex-col items-start gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:gap-3">
        <span>{showcaseCount} PROJECTS</span>
        <span aria-hidden="true" className="hidden text-[var(--ink-subtle)] sm:inline">·</span>
        <span>
          {isEn
            ? 'Drag or scroll the line · click a card to open it'
            : 'Geser atau scroll tali · klik kartu untuk membuka'}
        </span>
      </div>

      {/* Crawlable list of every project page, also useful for screen readers */}
      <nav
        aria-label={isEn ? 'All project pages' : 'Semua halaman proyek'}
        className="sr-only"
      >
        <ul>
          {showcaseProjects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              <p>{t(project.description)}</p>
            </li>
          ))}
        </ul>
      </nav>

      {mode === 'hanging' ? (
        <div className="relative mt-6 flex flex-col gap-5 lg:mx-[calc(50%-50vw)] lg:mt-10 lg:block lg:h-[clamp(480px,calc(100svh-260px),860px)]">
          {/* Active project readout, floating over the scene */}
          <aside
            aria-live="polite"
            className="relative z-20 w-full lg:pointer-events-none lg:absolute lg:top-[26%] lg:left-[clamp(24px,6vw,96px)] lg:w-[clamp(360px,32vw,440px)]"
          >
            <div className="pointer-events-auto relative bingkai-piksel bg-[var(--bg-surface)]/88 p-5 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>
                  {String(activeProjectIndex + 1).padStart(2, '0')} / {showcaseCount}
                </span>
                <span className="text-[var(--accent)]">{activeProject.status}</span>
              </div>

              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={activeProject.slug}
                  initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="pt-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {t(activeProject.role)} · {activeProject.year}
                  </p>
                  <h3 className="mt-2 font-pixel text-2xl leading-[1.1] tracking-tight text-[var(--ink-primary)]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--ink-body)]">
                    {t(activeProject.description)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeProject.stack.slice(0, 3).map((item) => (
                      <PixelTag key={item}>{item}</PixelTag>
                    ))}
                  </div>
                  <div className="mt-5">
                    <SharpButton
                      variant="primary"
                      size="md"
                      className="w-full justify-between"
                      onClick={() =>
                        openDetail(
                          activeProject,
                          cardRefs.current.get(activeProject.slug) ?? null
                        )
                      }
                    >
                      <span>{isEn ? 'Open project' : 'Buka proyek'}</span>
                      <ArrowUpRight
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </SharpButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </aside>

          {/* Full-area 3D scene */}
          <motion.div
            ref={stageRef}
            role="group"
            tabIndex={0}
            aria-label={
              isEn ? '3D hanging clothesline project gallery' : 'Galeri proyek jemuran 3D'
            }
            onPanStart={handlePanStart}
            onPan={handlePan}
            onPanEnd={handlePanEnd}
            onKeyDown={handleKeyDown}
            style={{ perspective: PERSPECTIVE, transformStyle: 'preserve-3d' }}
            className="relative h-[400px] w-full touch-pan-y overflow-hidden select-none focus-visible:outline-none sm:h-[500px] lg:absolute lg:inset-0 lg:h-full"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  'radial-gradient(ellipse 68% 58% at 54% 48%, var(--accent-soft) 0%, transparent 72%)',
              }}
            />

            <Clothesline
              className={cn(
                'z-[50] transition-opacity duration-200',
                pinsLeaving ? 'opacity-0' : 'opacity-100'
              )}
            />

            {stageSize.width > 0
              ? slotProjects.map((project, slot) => (
                  <ProjectCard
                    key={`slot-${slot}`}
                    project={project}
                    index={slot}
                    count={slotCount}
                    progress={progress}
                    velocity={smoothedVelocity}
                    swayTime={swayTime}
                    stageWidth={stageSize.width}
                    stageHeight={stageSize.height}
                    activeIndex={activeSlot}
                    mode="hanging"
                    detailOpen={detail !== null}
                    reducedMotion={shouldReduceMotion}
                    registerRef={registerRef}
                    onSelect={openDetail}
                    entryDelay={slot * 0.08}
                    pinsLeaving={pinsLeaving}
                  />
                ))
              : null}
          </motion.div>
        </div>
      ) : (
        <div className="mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
            <h3 className="font-pixel text-lg tracking-tight text-[var(--ink-primary)]">
              {isEn ? 'All projects' : 'Semua proyek'}
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {filteredProjects.length} / {showcaseCount}
            </span>
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'Filter by tag' : 'Filter berdasarkan tag'}
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            {TAG_OPTIONS.map((option) => {
              const isSelected = tagFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setTagFilter(option.key)}
                  className={cn(
                    'relative inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[3px] border px-3.5 font-mono text-[11px] uppercase tracking-wider transition-colors duration-200',
                    isSelected
                      ? 'border-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'tagFilterPill'}
                      transition={navPillSpring}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[2px] bg-[var(--ink-primary)]"
                    />
                  ) : null}
                  <span className="relative z-10">{isEn ? option.label.en : option.label.id}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={`${project.slug}-grid`}
                project={project}
                index={0}
                count={showcaseCount}
                progress={progress}
                velocity={smoothedVelocity}
                swayTime={swayTime}
                stageWidth={stageSize.width}
                stageHeight={stageSize.height}
                activeIndex={activeSlot}
                mode="grid"
                detailOpen={detail !== null}
                reducedMotion={shouldReduceMotion}
                registerRef={registerRef}
                onSelect={openDetail}
                entryDelay={0}
              />
            ))}
          </div>
        </div>
      )}

      {detail && detailProject ? (
        <ProjectDetail
          project={detailProject}
          stage={detail.stage}
          mediaRef={mediaRef}
          onClose={closeDetail}
        />
      ) : null}

      {flight ? (
        <FlightClone
          project={flight.project}
          from={flight.from}
          to={flight.to}
          onDone={detail ? handleFlightDone : handleReturnDone}
        />
      ) : null}
    </section>
  );
}

function FlightClone({
  project,
  from,
  to,
  onDone,
}: {
  project: ShowcaseProject;
  from: DOMRect;
  to: DOMRect;
  onDone: () => void;
}) {
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const scaleX = from.width / to.width;
  const scaleY = from.height / to.height;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: dx, y: dy, scaleX, scaleY, rotateY: -18, opacity: 1 }}
      animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1, rotateY: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={onDone}
      style={{
        position: 'fixed',
        left: to.left,
        top: to.top,
        width: to.width,
        height: to.height,
        zIndex: 60,
        transformOrigin: '50% 50%',
        pointerEvents: 'none',
        perspective: 1000,
      }}
      className="overflow-hidden border border-[#D4CCB8] bg-[#f4efe3] p-1.5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]"
    >
      <ProjectMedia project={project} className="h-full" />
    </motion.div>
  );
}
