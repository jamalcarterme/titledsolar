import type { Metadata } from 'next';
import { ProductDetail } from '@/components/views/ProductDetail';
import { products } from '@/mocks/data';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = products.find((x) => x.slug === params.slug);
  return { title: p?.seoTitle || p?.name || 'Product', description: p?.seoDescription || p?.summary };
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ProductDetail slug={params.slug} />;
}
