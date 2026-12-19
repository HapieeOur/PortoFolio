import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgImage,
} from '@/shared/og/renderOgImage';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Experience of Achmad Miftakhul Hafi (Vyee)';

export default function Image() {
  return renderOgImage({
    page: 'Experience',
    subtitle: 'Hummatech internship, ML labs and PromptForge',
  });
}
