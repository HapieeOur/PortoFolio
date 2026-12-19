'use client';

import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { PixelTag, SharpCard, SharpModal } from '@/shared/components/ui';

export interface SkillsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SkillsModal({ isOpen, onClose }: SkillsModalProps) {
  const { t } = useLanguage();
  const { skillsModal, uiCopy } = portfolioData;

  return (
    <SharpModal
      isOpen={isOpen}
      onClose={onClose}
      title={t(uiCopy.skillsModal.title)}
      className="max-w-3xl"
    >
      <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
        {t(uiCopy.skillsModal.subtitle)}
      </p>

      <div className="mt-6">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          {t(uiCopy.skillsModal.areasHeading)}
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {skillsModal.areas.map((area) => (
            <SharpCard key={area.id} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-pixel text-base tracking-tight text-[var(--ink-primary)]">
                  {t(area.title)}
                </h4>
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-body)]">
                {t(area.description)}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {area.stack.map((item) => (
                  <PixelTag key={item} cornerHighlight>
                    {item}
                  </PixelTag>
                ))}
              </div>
            </SharpCard>
          ))}
        </div>
      </div>

      <div className="mt-7 border-t border-[var(--border-hairline)] pt-5">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          {t(uiCopy.skillsModal.stackHeading)}
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {skillsModal.stack.map((tech) => (
            <PixelTag key={tech} cornerHighlight>
              {tech}
            </PixelTag>
          ))}
        </div>
      </div>
    </SharpModal>
  );
}