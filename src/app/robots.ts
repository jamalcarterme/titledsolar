import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Admin pages carry a noindex tag, so they are not listed here.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE_URL}/sitemap.xml` };
}
