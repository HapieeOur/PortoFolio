'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, Github } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { TerminalEasterEgg } from './TerminalEasterEgg';

const githubHref =
  portfolioData.socials.find((social) => social.id === 'github')?.href ??
  'https://github.com/HapieeOur/';

export function SiteFooter() {
  const { language } = useLanguage();
  const pathname = usePathname();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const isEn = language === 'en';
  const isContact = pathname === '/contact';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mx-auto max-w-[1360px] px-6 pb-10 pt-16 sm:px-10 lg:px-12">
      <div className="flex flex-col gap-4 border-t border-dashed border-[var(--border-strong)] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span>© 2026 {portfolioData.identity.fullName}</span>
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 transition-colors hover:text-[var(--accent)]"
          >
            <span>Built with React &amp; Motion</span>
            <span aria-hidden="true" className="kursor-terminal text-[var(--accent)]">
              _
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {!isContact ? (
            <Link
              href="/contact"
              className="bingkai-piksel inline-flex min-h-[44px] items-center gap-2 bg-[var(--bg-surface)] px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:[--bingkai:var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{isEn ? 'Get in touch' : 'Hubungi saya'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          ) : null}

          {!isContact ? (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-body)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          ) : null}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={isEn ? 'Back to top' : 'Kembali ke atas'}
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-body)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <TerminalEasterEgg isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </footer>
  );
}
