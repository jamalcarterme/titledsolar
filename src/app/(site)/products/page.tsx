import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/layout/PageHero';
import { Spinner } from '@/components/ui';
import { Catalogue } from '@/components/views/Catalogue';

export const metadata: Metadata = { title: 'Products' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Products" title="Solar and electrical equipment" text="Browse, then enquire on WhatsApp or request a quote." />
      <Suspense fallback={<Spinner />}><Catalogue /></Suspense>
    </>
  );
}
