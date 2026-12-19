import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgImage,
} from '@/shared/og/renderOgImage';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Contact Achmad Miftakhul Hafi (Vyee)';

export default function Image() {
  return renderOgImage({
    page: 'Contact',
    subtitle: 'Open for freelance and junior backend roles',
  });
}
