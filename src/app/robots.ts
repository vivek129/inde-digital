import type { MetadataRoute } from 'next';
import { indexable, siteUrl } from '../seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: indexable && siteUrl ? `${siteUrl}/sitemap.xml` : undefined,
  };
}
