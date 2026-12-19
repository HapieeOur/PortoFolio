import type { Metadata } from 'next';
import { AboutSection } from '@/features/about/AboutSection';
import { SiteFooter } from '@/features/contact/SiteFooter';
import { JsonLd } from '@/shared/components/JsonLd';
import { pageMetadata, personJsonLd } from '@/shared/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'About Achmad Miftakhul Hafi (Vyee): software engineering student, backend developer, and Flutter mobile builder from East Java, Indonesia.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <AboutSection />
      <SiteFooter />
    </>
  );
}
