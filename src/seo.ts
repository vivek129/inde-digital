import type { Metadata } from 'next';
import { socialProfiles } from './social';

const origin = process.env.NEXT_PUBLIC_SITE_URL;
export const siteUrl = origin ? new URL(origin).origin : undefined;
export const indexable = process.env.NODE_ENV === 'production' &&
  process.env.NEXT_PUBLIC_DEPLOY_CONTEXT === 'production';

export const organization = {
  '@type': 'Organization',
  name: 'INDE Digital',
  sameAs: socialProfiles.map(profile => profile.href),
  ...(siteUrl && {
    '@id': `${siteUrl}/#organization`,
    url: siteUrl,
    logo: `${siteUrl}/brand-assets/avatar.png`,
  }),
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  const image = {
    url: '/brand-assets/social-preview.jpg',
    width: 1200,
    height: 630,
    alt: 'INDE Digital logo above a painted landscape',
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: 'INDE Digital', url: path, title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
