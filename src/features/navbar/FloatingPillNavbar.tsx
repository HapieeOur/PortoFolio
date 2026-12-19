import { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useHashRoute } from '@/app/useHashRoute';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { portfolioData } from '@/data/portfolio';
import { useActiveSection } from '@/shared/hooks';
import { cn } from '@/shared/lib/utils';
import { EDITORIAL_EASE, navPillSpring } from '@/shared/motion';

const NAV_SECTIONS = ['hero', 'about', 'projects', 'experience', 'contact'] as const;

interface NavLinkItem {
  id: 'about' | 'projects' | 'experience' | 'contact';
  href: string;
  label: { en: string; id: string };
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', href: '#about', label: { en: 'ABOUT', id: 'TENTANG' } },
  { id: 'projects', href: '#projects', label: { en: 'PROJECTS', id: 'PROYEK' } },
  { id: 'experience', href: '#experience', label: { en: 'EXPERIENCE', id: 'PENGALAMAN' } },
  { id: 'contact', href: '#contact', label: { en: 'CONTACT', id: 'KONTAK' } },
];

export function FloatingPillNavbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { route } = useHashRoute();
  const observedSection = useActiveSection(NAV_SECTIONS);
  const activeSection = route === 'projects' ? 'projects' : observedSection;
  const shouldReduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex flex-col items-center px-4 sm:top-5">
      <nav
        aria-label="Primary navigation"
        data-kursor-navbar=""
        className="glass pointer-events-auto flex items-center justify-between gap-1.5 rounded-full px-2 py-1.5 transition-transform duration-300 data-[dibidik]:scale-[1.035] sm:gap-2"
      >
        <a
          href="#hero"
          onClick={handleLinkClick}
          aria-label={`${portfolioData.identity.fullName} — Home`}
          className={cn(
            'relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-3.5 font-pixel text-sm tracking-wide transition-colors duration-200',
            activeSection === 'hero'
              ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
              : 'text-[var(--ink-primary)] hover:bg-[var(--bg-inset)]'
          )}
        >
          {portfolioData.identity.monogram}
        </a>

        <div className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={cn(
                  'relative inline-flex min-h-[44px] items-center justify-center rounded-full px-3.5 font-silk text-xs uppercase tracking-[0.04em] transition-colors duration-200',
                  isActive
                    ? 'text-[var(--bg-canvas)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] data-[dibidik]:text-[var(--ink-primary)]'
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : 'navPill'}
                    transition={navPillSpring}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[var(--ink-primary)]"
                  />
                ) : null}
                <span className="relative z-10">{t(item.label)}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t(portfolioData.uiCopy.nav.toggleLanguage)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-transparent px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--border-hairline)] hover:bg-[var(--bg-inset)] hover:text-[var(--ink-primary)]"
          >
            <Globe className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>
              <span className={language === 'en' ? 'text-[var(--ink-primary)] font-semibold' : ''}>
                EN
              </span>
              <span className="mx-1 text-[var(--ink-subtle)]">|</span>
              <span className={language === 'id' ? 'text-[var(--ink-primary)] font-semibold' : ''}>
                ID
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t(portfolioData.uiCopy.nav.toggleTheme)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-transparent text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--border-hairline)] hover:bg-[var(--bg-inset)] hover:text-[var(--ink-primary)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-transparent text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--border-hairline)] hover:bg-[var(--bg-inset)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="pointer-events-auto mt-2 w-full max-w-xs rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 p-2 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={cn(
                      'flex min-h-[44px] items-center justify-between rounded-[3px] px-3.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-150',
                      isActive
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                        : 'text-[var(--ink-body)] hover:bg-[var(--bg-inset)] hover:text-[var(--ink-primary)]'
                    )}
                  >
                    <span>{t(item.label)}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 bg-[var(--accent)]"
                      />
                    ) : null}
                  </a>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
