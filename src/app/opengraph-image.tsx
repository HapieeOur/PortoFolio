import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgImage,
} from '@/shared/og/renderOgImage';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt =
  'Achmad Miftakhul Hafi (Vyee) — Backend, Mobile & Machine Learning Developer';

export default function Image() {
  return renderOgImage({ page: 'Home' });
}
