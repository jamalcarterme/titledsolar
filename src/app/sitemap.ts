import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { landings } from '@/lib/landing';
import { seoProducts } from '@/lib/catalogue';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await seoProducts();
  const paths = ['', '/about', '/products', '/services', '/projects', '/contact', '/load-calculator', ...landings.map((l) => `/${l.slug}`), ...products.filter((p) => p.published).map((p) => `/products/${p.slug}`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
