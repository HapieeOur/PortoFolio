import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './presets';

const PRELOADER_STORAGE_KEY = 'vyee-preloaded';
const GREETINGS = ['Halo', 'Hello', 'Servus', 'Vyee'] as const;
const GREETING_STEP_MS = 170;

export interface PreloaderProps {
  onComplete?: () => void;
}

function hasPreloadedInSession(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markPreloadedInSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

export function Preloader({ onComplete }: PreloaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [visible, setVisible] = useState<boolean>(() => {
    if (shouldReduceMotion) return false;
    return !hasPreloadedInSession();
  });
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || !visible) {
      markPreloadedInSession();
      onCompleteRef.current?.();
      return;
    }

    const timers: number[] = [];

    for (let i = 1; i < GREETINGS.length; i += 1) {
      timers.push(
        window.setTimeout(() => {
          setGreetingIndex(i);
        }, i * GREETING_STEP_MS),
      );
    }

    timers.push(
      window.setTimeout(() => {
        markPreloadedInSession();
        setVisible(false);
      }, GREETINGS.length * GREETING_STEP_MS),
    );

    return () => {
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
    };
  }, [shouldReduceMotion, visible]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <AnimatePresence onExitComplete={() => onCompleteRef.current?.()}>
      {visible ? (
        <motion.div
          key="vyee-preloader"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: -12,
            transition: { duration: 0.35, ease: EDITORIAL_EASE },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#121110] text-[#EDE9E0] select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.25, ease: EDITORIAL_EASE },
            }}
            className="flex items-center gap-3 tracking-tight"
          >
            <span
              className="inline-block w-2.5 h-2.5 shrink-0 bg-[#D4A359]"
              style={{ backgroundColor: 'var(--accent, #D4A359)' }}
            />
            <span className="font-pixel text-2xl sm:text-3xl tracking-tight">
              {GREETINGS[greetingIndex]}
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
