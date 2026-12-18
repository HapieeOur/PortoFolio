import { MotionConfig } from 'motion/react';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { DashedDivider } from '@/shared/components/ui';
import { Preloader, TargetingCursor } from '@/shared/motion';
import { FloatingPillNavbar } from '@/features/navbar/FloatingPillNavbar';
import { HeroSection } from '@/features/hero/HeroSection';
import { SkillsMarqueeSection } from '@/features/skills/SkillsMarqueeSection';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { AboutSection } from '@/features/about/AboutSection';
import { ExperienceSection } from '@/features/experience/ExperienceSection';
import { ContactFooterSection } from '@/features/contact/ContactFooterSection';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[3px] focus:border focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--ink-primary)]"
            >
              Skip to content
            </a>
            <Preloader />
            <TargetingCursor />
            <FloatingPillNavbar />
            <main id="main-content">
              <HeroSection />
              <SkillsMarqueeSection />
              <ProjectsSection />
              <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
                <DashedDivider />
              </div>
              <AboutSection />
              <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
                <DashedDivider />
              </div>
              <ExperienceSection />
              <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
                <DashedDivider />
              </div>
              <ContactFooterSection />
            </main>
          </div>
        </MotionConfig>
      </LanguageProvider>
    </ThemeProvider>
  );
}
