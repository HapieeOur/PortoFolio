import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import '@/styles/index.css';
import { TargetingCursor } from '@/shared/motion';
import { FloatingPillNavbar } from '@/features/navbar/FloatingPillNavbar';
import { SITE_NAME, SITE_URL } from '@/shared/lib/seo';
import { Providers } from './providers';

const SITE_TITLE =
  'Achmad Miftakhul Hafi (Vyee) — Backend, Mobile & Machine Learning Developer';
const SITE_DESCRIPTION =
  'Portfolio of Achmad Miftakhul Hafi (Vyee) — Backend, Mobile & Machine Learning Developer building structured Laravel backends, cross-platform Flutter apps, and applied ML workflows.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: 'Achmad Miftakhul Hafi' }],
  applicationName: SITE_NAME,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: 'en_US',
    alternateLocale: ['id_ID'],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: 'Backend, Mobile & Machine Learning Developer based in Indonesia (East Java).',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#121110',
};

const THEME_INIT_SCRIPT = `(function () {
  try {
    var stored = localStorage.getItem('vyee-theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Geist:wght@400;500;600;700&family=Jersey+15&family=Pixelify+Sans:wght@500;600;700&family=Silkscreen:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] antialiased selection:bg-[var(--accent-soft)] selection:text-[var(--ink-primary)]">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[3px] focus:border focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--ink-primary)]"
          >
            Skip to content
          </a>
          <TargetingCursor />
          <FloatingPillNavbar />
          <main id="main-content">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
