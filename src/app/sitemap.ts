import type { MetadataRoute } from 'next';
import { caseStudies, insights } from '../content';
import { indexable, siteUrl } from '../seo';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || !indexable) return [];
  const paths = [
    '/', '/about/', '/services/', '/work/', '/insights/', '/contact/', '/brand/',
    ...insights.map(note => `/insights/${note.slug}/`),
    ...caseStudies.filter(study => study.published).map(study => `/work/${study.slug}/`),
  ];
  return paths.map(path => ({ url: siteUrl + path }));
}
