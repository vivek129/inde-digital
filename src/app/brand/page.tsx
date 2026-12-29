import { pageMetadata } from '../../seo';
import BrandGuide from '../../BrandGuide';

export const metadata = pageMetadata(
  '/brand/',
  'Brand Assets & Logo Downloads | INDE Digital',
  'Download INDE Digital logos, social media templates and brand guidelines. Explore the studio’s colour palette, typography and identity system.',
);

export default function BrandPage() {
  return <BrandGuide />;
}
