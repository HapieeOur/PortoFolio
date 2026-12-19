'use client';

import { useEffect, useState } from 'react';
import {
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'motion/react';

interface PendulumOptions {
  /** Ring progress in [0, 1] driven by drag, wheel or keyboard. */
  progress: MotionValue<number>;
  /** Monotonic seconds clock, shared by every card. */
  swayTime: MotionValue<number>;
  /** Slot index, used to give each card its own mass, phase and period. */
  index: number;
  /** False under prefers-reduced-motion, which freezes the sway. */
  enabled: boolean;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// Per-card constants so the line never swings in unison.
const MASSES = [0.7, 1, 1.3, 0.85, 1.15, 0.95, 1.25, 0.75, 1.05, 1.2, 0.9];
const PHASES = [0.7, 2.1, 4.4, 1.3, 3.6, 5.2, 2.8, 0.2, 4.9, 1.9, 3.1];
const PERIODS = [4.2, 5.1, 4.7, 5.6, 4.4, 5.3, 4.9, 4.1, 5.8, 4.6, 5.0];
const DRAG_GAIN = 16;

/**
 * Pendulum angle for one hanging card.
 *
 * Input velocity is smoothed with a spring (heavier cards lag more), scaled
 * into a clamped drag angle, and summed with a slow idle sway. Everything is
 * transform-only, so it stays on the compositor.
 */
export function usePendulum({
  progress,
  swayTime,
  index,
  enabled,
}: PendulumOptions): MotionValue<number> {
  const mass = MASSES[index % MASSES.length];
  const phase = PHASES[index % PHASES.length];
  const period = PERIODS[index % PERIODS.length];

  // Keep the very first render at zero so SSR markup and hydration match.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);

  const velocity = useVelocity(progress);
  const smoothVelocity = useSpring(velocity, {
    stiffness: 90 / mass,
    damping: 18,
    mass,
  });

  const dragAngle = useTransform(smoothVelocity, (value) =>
    clamp((value * DRAG_GAIN) / mass, -10, 10)
  );

  const idleAngle = useTransform(
    swayTime,
    (seconds) => Math.sin((seconds / period) * Math.PI * 2 + phase) * 1
  );

  return useTransform(
    [dragAngle, idleAngle],
    ([drag, idle]) =>
      enabled && ready ? (drag as number) + (idle as number) : 0
  );
}
