import type { Metadata } from 'next';
import { seoProducts } from '@/lib/catalogue';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { Suspense } from 'react';
import { PageHero } from '@/components/layout/PageHero';
import { Catalogue } from '@/components/views/Catalogue';

export const metadata: Metadata = pageMeta('/products', 'Solar Panels, Inverters and Batteries in Port Harcourt', 'Browse solar panels, lithium batteries, inverters and electrical equipment, then request a quote or enquire on WhatsApp.');

export default async function Page() {
  const products = (await seoProducts()).filter((x) => x.published);
  return (
    <>
      <PageHero eyebrow="Products" title="Solar and electrical equipment" text="Browse, then enquire on WhatsApp or request a quote." />
      {/* The filterable catalogue runs in the browser; these links are what the page HTML contains. */}
      <Suspense fallback={<ul className="wrap grid gap-3 py-10">{products.map((x) => <li key={x.id}><Link href={`/products/${x.slug}`} className="font-semibold text-navy">{x.name}</Link><p className="text-sm">{x.summary}</p></li>)}</ul>}><Catalogue /></Suspense>
    </>
  );
}
