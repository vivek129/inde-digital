import Image from 'next/image';

export const brandImages = {
  hero: { src: '/media/digital-campaign-hero.webp', alt: 'INDE campaign concept across a website, social media story and digital advertising display' },
  strategy: { src: '/media/brand-strategy-digital.webp', alt: 'A brand strategy workspace connecting audience research, positioning, colours and typography' },
  creative: { src: '/media/creative-content-campaign.webp', alt: 'Coordinated social stories, campaign designs and a video editing timeline in INDE orange and navy' },
  growth: { src: '/media/performance-campaign-editorial.webp', alt: 'Search and social advertising campaigns beside a mobile landing page for customer enquiries' },
  automation: { src: '/media/crm-automation-editorial.webp', alt: 'A person reviewing a CRM workspace with new enquiries, review and follow-up stages' },
} as const;

export function BrandImage({ image, priority = false, sizes = '(max-width: 980px) 100vw, 50vw' }: {
  image: keyof typeof brandImages; priority?: boolean; sizes?: string;
}) {
  return <Image {...brandImages[image]} fill sizes={sizes} preload={priority} className="brand-image" />;
}
