'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const LERP_FACTOR = 0.22;
const DEFAULT_SIZE = 34;
const TARGET_PADDING = 6;
const POINTER_QUERY = '(pointer: fine) and (hover: hover)';
const TARGET_SELECTOR = 'a, button, [role="button"], [data-kursor-target]';

interface CursorBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function TargetingCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(POINTER_QUERY).matches;
  });

  const reticleRef = useRef<HTMLDivElement | null>(null);
  const currentRef = useRef<CursorBox>({
    x: 0,
    y: 0,
    w: DEFAULT_SIZE,
    h: DEFAULT_SIZE,
  });
  const targetRef = useRef<CursorBox>({
    x: 0,
    y: 0,
    w: DEFAULT_SIZE,
    h: DEFAULT_SIZE,
  });
  const hasShownRef = useRef(false);
  const activeNavTargetRef = useRef<Element | null>(null);
  const activeNavRef = useRef<Element | null>(null);

  const isActive = isFinePointer && !shouldReduceMotion;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia(POINTER_QUERY);
    setIsFinePointer(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setIsFinePointer(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    if (!isActive) {
      document.body.removeAttribute('data-kursor-bidik');
      return;
    }

    document.body.setAttribute('data-kursor-bidik', '');

    let rafId = 0;

    const clearDibidik = () => {
      if (activeNavTargetRef.current) {
        activeNavTargetRef.current.removeAttribute('data-dibidik');
        activeNavTargetRef.current = null;
      }
      if (activeNavRef.current) {
        activeNavRef.current.removeAttribute('data-dibidik');
        activeNavRef.current = null;
      }
    };

    const hideReticle = () => {
      const reticle = reticleRef.current;
      if (reticle) {
        reticle.removeAttribute('data-tampil');
        reticle.removeAttribute('data-membidik');
        reticle.removeAttribute('data-ditekan');
      }
      hasShownRef.current = false;
      clearDibidik();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const reticle = reticleRef.current;
      if (!reticle) return;

      const el = document.elementFromPoint(event.clientX, event.clientY);

      if (
        el?.closest('[data-kursor="asli"]') ||
        el?.closest('[data-kursor="grab"]')
      ) {
        reticle.removeAttribute('data-tampil');
        reticle.removeAttribute('data-membidik');
        clearDibidik();
        return;
      }

      reticle.setAttribute('data-tampil', '');

      const target = el?.closest(TARGET_SELECTOR);
      const shouldSkip = Boolean(el?.closest('[data-kursor="lewati"]'));

      if (target && !shouldSkip) {
        const rect = target.getBoundingClientRect();
        targetRef.current = {
          x: rect.left - TARGET_PADDING,
          y: rect.top - TARGET_PADDING,
          w: rect.width + TARGET_PADDING * 2,
          h: rect.height + TARGET_PADDING * 2,
        };
        reticle.setAttribute('data-membidik', '');

        const nav = target.closest('nav[data-kursor-navbar]');
        if (nav) {
          if (activeNavTargetRef.current && activeNavTargetRef.current !== target) {
            activeNavTargetRef.current.removeAttribute('data-dibidik');
          }
          if (activeNavRef.current && activeNavRef.current !== nav) {
            activeNavRef.current.removeAttribute('data-dibidik');
          }
          target.setAttribute('data-dibidik', '');
          nav.setAttribute('data-dibidik', '');
          activeNavTargetRef.current = target;
          activeNavRef.current = nav;
        } else {
          clearDibidik();
        }
      } else {
        reticle.removeAttribute('data-membidik');
        clearDibidik();
        targetRef.current = {
          x: event.clientX - DEFAULT_SIZE / 2,
          y: event.clientY - DEFAULT_SIZE / 2,
          w: DEFAULT_SIZE,
          h: DEFAULT_SIZE,
        };
      }

      if (!hasShownRef.current) {
        hasShownRef.current = true;
        currentRef.current = { ...targetRef.current };
      }
    };

    const handlePointerDown = () => {
      reticleRef.current?.setAttribute('data-ditekan', '');
    };

    const handlePointerUp = () => {
      reticleRef.current?.removeAttribute('data-ditekan');
    };

    const tick = () => {
      const reticle = reticleRef.current;
      if (reticle) {
        const cur = currentRef.current;
        const tgt = targetRef.current;

        cur.x += (tgt.x - cur.x) * LERP_FACTOR;
        cur.y += (tgt.y - cur.y) * LERP_FACTOR;
        cur.w += (tgt.w - cur.w) * LERP_FACTOR;
        cur.h += (tgt.h - cur.h) * LERP_FACTOR;

        reticle.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
        reticle.style.width = `${cur.w.toFixed(2)}px`;
        reticle.style.height = `${cur.h.toFixed(2)}px`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    window.addEventListener('blur', hideReticle);
    document.addEventListener('mouseleave', hideReticle);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('blur', hideReticle);
      document.removeEventListener('mouseleave', hideReticle);
      clearDibidik();
      document.body.removeAttribute('data-kursor-bidik');
    };
  }, [isActive]);

  if (!isActive) {
    return null;
  }

  return (
    <div ref={reticleRef} className="kursor-bidik" aria-hidden="true">
      <div className="kursor-bidik-putar">
        <span className="kursor-bidik-siku" data-sudut="ka" />
        <span className="kursor-bidik-siku" data-sudut="kb" />
        <span className="kursor-bidik-siku" data-sudut="bb" />
        <span className="kursor-bidik-siku" data-sudut="bk" />
      </div>
      <span className="kursor-bidik-titik" />
    </div>
  );
}