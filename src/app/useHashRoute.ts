import { useEffect, useState } from 'react';

export type AppRoute = 'home' | 'projects';

const PROJECTS_ROUTE = /^#\/projects\/?$/i;

export function resolveRoute(hash: string): AppRoute {
  return PROJECTS_ROUTE.test(hash) ? 'projects' : 'home';
}

function readHash(): string {
  if (typeof window === 'undefined') return '';
  return window.location.hash;
}

export function useHashRoute(): { route: AppRoute; hash: string } {
  const [hash, setHash] = useState<string>(readHash);

  useEffect(() => {
    const handleHashChange = () => setHash(readHash());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return { route: resolveRoute(hash), hash };
}
