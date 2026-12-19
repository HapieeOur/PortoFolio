import { portfolioData } from '@/data/portfolio';

const emailSocial = portfolioData.socials.find((social) => social.id === 'email');

export const EMAIL_ADDRESS =
  emailSocial?.handle ?? 'miftakhulhafi1249@gmail.com';

export const EMAIL_HREF = `mailto:${EMAIL_ADDRESS}`;
