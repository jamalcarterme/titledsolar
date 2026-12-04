import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = { title: 'Enquiries', robots: { index: false } };

/* The brief rules out a shopping cart, so this route only redirects visitors to the enquiry options. */
export default function Page() {
  return (
    <>
      <PageHero eyebrow="No cart needed" title="We work by enquiry and quote" text="There is no online checkout. Choose a product, then message us or request a quote." />
      <div className="wrap flex flex-wrap gap-3 py-16">
        <Link href="/products" className="btn-primary">Browse products</Link>
        <Link href="/contact" className="btn-outline">Contact us</Link>
      </div>
    </>
  );
}
