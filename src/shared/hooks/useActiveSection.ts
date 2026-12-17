import { useEffect, useState } from 'react';

const DEFAULT_SECTIONS = [
  'hero',
  'projects',
  'about',
  'experience',
  'contact',
] as const;

export function useActiveSection(
  sectionIds: readonly string[] = DEFAULT_SECTIONS
): string {
  const [activeSection, setActiveSection] = useState<string>(
    sectionIds[0] ?? 'hero'
  );

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size > 0) {
          let bestId = sectionIds[0] ?? 'hero';
          let bestRatio = -1;
          for (const [id, ratio] of visibleRatios.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          setActiveSection(bestId);
          return;
        }

        const scrollProbe = window.scrollY + window.innerHeight * 0.35;
        let current = sectionIds[0] ?? 'hero';
        for (const el of elements) {
          if (el.offsetTop <= scrollProbe) {
            current = el.id;
          }
        }
        setActiveSection(current);
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeSection;
}
