import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { seoCategories, seoProducts, seoProjects, seoServices } from '@/lib/catalogue';
import { pageMeta } from '@/lib/seo';
import { content } from '@/mocks/data';

export const metadata: Metadata = pageMeta('/', content.seoTitle, content.seoDescription, true);
export default async function Page() {
  const [services, products, categories, projects] = await Promise.all([seoServices(), seoProducts(), seoCategories(), seoProjects()]);
  return <HomeView initial={{ services, products, categories, projects }} />;
}
