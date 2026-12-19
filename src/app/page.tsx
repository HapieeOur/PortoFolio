import type { Metadata } from 'next';
import { SiteFooter } from '@/features/contact/SiteFooter';
import { HeroSection } from '@/features/hero/HeroSection';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { SkillsMarqueeSection } from '@/features/skills/SkillsMarqueeSection';
import { JsonLd } from '@/shared/components/JsonLd';
import { pageMetadata, personJsonLd } from '@/shared/lib/seo';

export const metadata: Metadata = pageMetadata({
  description:
    'Portfolio of Achmad Miftakhul Hafi (Vyee): Laravel backends, Flutter apps, and network automation tools built for schools, shops, and field technicians in East Java, Indonesia.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <HeroSection />
      <SkillsMarqueeSection />
      <ProjectsSection />
      <SiteFooter />
    </>
  );
}
