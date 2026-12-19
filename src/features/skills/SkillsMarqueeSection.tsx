'use client';

import { useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SharpButton } from '@/shared/components/ui';
import { SkillsModal } from './SkillsModal';

export function SkillsMarqueeSection() {
  const { language } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);

  const domains = portfolioData.marqueeDomains[language];
  const stack = portfolioData.marqueeStack;

  const buttonLabel =
    language === 'en' ? 'VIEW ALL SKILLS' : 'LIHAT SEMUA KEAHLIAN';

  return (
    <section
      id="skills"
      aria-label={language === 'en' ? 'Technical skills marquee' : 'Daftar keahlian teknis'}
      className="relative overflow-hidden border-y-2 border-dashed border-[var(--border-dashed)] bg-[var(--bg-surface)]/45 py-6"
    >
      <div className="space-y-3">
        {/* Top row: engineering domains scrolling left */}
        <div className="group overflow-hidden">
          <div
            className="marquee-track flex w-max items-center"
            style={
              {
                '--marquee-duration': '71.25s',
                '--marquee-direction': 'normal',
              } as CSSProperties
            }
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center"
              >
                {domains.map((domain) => (
                  <div
                    key={`${dupIndex}-${domain}`}
                    className="flex items-center gap-4 px-4"
                  >
                    <span className="font-silk text-xs uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                      {domain}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-[var(--accent)]"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row: core stack scrolling right */}
        <div className="group overflow-hidden">
          <div
            className="marquee-track flex w-max items-center"
            style={
              {
                '--marquee-duration': '146.41s',
                '--marquee-direction': 'reverse',
              } as CSSProperties
            }
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center"
              >
                {stack.map((tech) => (
                  <div
                    key={`${dupIndex}-${tech}`}
                    className="flex items-center gap-4 px-4"
                  >
                    <span className="font-mono text-[15px] tracking-wide text-[var(--ink-muted)]">
                      {tech}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 bg-[var(--border-strong)]"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex justify-center px-6">
        <SharpButton
          variant="outline"
          size="sm"
          onClick={() => setModalOpen(true)}
        >
          <span>{buttonLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </SharpButton>
      </div>

      <SkillsModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}