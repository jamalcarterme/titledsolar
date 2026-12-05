import type { Metadata } from 'next';
import { ProductDetail } from '@/components/views/ProductDetail';
import { pageMeta } from '@/lib/seo';
import { seoCategories, seoProducts } from '@/lib/catalogue';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = (await seoProducts()).find((x) => x.slug === params.slug);
  const path = `/products/${params.slug}`;
  if (!p) return { title: 'Product', alternates: { canonical: path } };
  return pageMeta(path, p.seoTitle || p.name, p.seoDescription || p.summary, Boolean(p.seoTitle));
}

export default async function Page({ params }: { params: { slug: string } }) {
  const [all, categories] = await Promise.all([seoProducts(), seoCategories()]);
  return <ProductDetail slug={params.slug} initial={{ products: all.filter((p) => p.published), categories }} />;
}
