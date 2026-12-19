import { ContactFooterSection } from '@/features/contact/ContactFooterSection';
import { ExperienceSection } from '@/features/experience/ExperienceSection';
import { HeroSection } from '@/features/hero/HeroSection';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { SkillsMarqueeSection } from '@/features/skills/SkillsMarqueeSection';
import { DashedDivider } from '@/shared/components/ui';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SkillsMarqueeSection />
      <ProjectsSection />
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <DashedDivider />
      </div>
      <ExperienceSection />
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <DashedDivider />
      </div>
      <ContactFooterSection />
    </>
  );
}
