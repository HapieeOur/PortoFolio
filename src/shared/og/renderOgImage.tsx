import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';

const fontDir = path.join(process.cwd(), 'src/shared/og/fonts');
const pixelFont = readFileSync(path.join(fontDir, 'PixelifySans-SemiBold.ttf'));
const monoFont = readFileSync(path.join(fontDir, 'GeistMono-Regular.ttf'));

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export interface OgImageInput {
  page: string;
  subtitle?: string;
}

/**
 * Shared 1200x630 social card. Uses the same Pixelify Sans + Geist Mono
 * fonts as the site.
 */
export function renderOgImage({ page, subtitle }: OgImageInput) {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          backgroundColor: '#121110',
          color: '#EDE9E0',
          padding: '56px 64px',
          justifyContent: 'space-between',
          fontFamily: 'Pixel',
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'Mono',
            fontSize: 20,
            letterSpacing: 4,
            color: '#8E887C',
            textTransform: 'uppercase',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 14, height: 14, backgroundColor: '#D4A359' }} />
            <span>Vyee / Portfolio</span>
          </div>
          <span>{page}</span>
        </div>

        {/* Middle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 96,
              lineHeight: 1.02,
              letterSpacing: -1,
              maxWidth: 1000,
            }}
          >
            Achmad Miftakhul Hafi
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Mono',
              fontSize: 28,
              color: '#C8C2B6',
            }}
          >
            {subtitle ?? 'Backend, Mobile & Machine Learning Developer'}
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #2B2824',
            paddingTop: 22,
            fontFamily: 'Mono',
            fontSize: 20,
            letterSpacing: 2,
            color: '#8E887C',
            textTransform: 'uppercase',
          }}
        >
          <span>vyeedev.my.id</span>
          <span style={{ color: '#D4A359' }}>Indonesia · East Java</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Pixel', data: pixelFont, style: 'normal', weight: 600 },
        { name: 'Mono', data: monoFont, style: 'normal', weight: 400 },
      ],
    }
  );
}
