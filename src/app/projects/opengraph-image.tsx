import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgImage,
} from '@/shared/og/renderOgImage';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Projects by Achmad Miftakhul Hafi (Vyee)';

export default function Image() {
  return renderOgImage({
    page: 'Projects',
    subtitle: 'Backend systems, mobile apps, automation and ML',
  });
}
