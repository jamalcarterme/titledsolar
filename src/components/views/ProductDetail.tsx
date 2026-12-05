'use client';
import type { Category, Product } from '@/types';
import { MessageCircle, Minus, Plus } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useQuery } from '@/hooks/useQuery';
import { useSite } from '@/hooks/useSite';
import { availabilityLabel, formatPrice, waLink } from '@/lib/format';
import { api } from '@/services';
import { EnquiryForm } from '../EnquiryForm';
import { ProductCard } from '../cards';
import { Empty, Modal, Spinner } from '../ui';
import { Gallery } from '../ui/Gallery';

export function ProductDetail({ slug, initial }: { slug: string; initial?: { products: Product[]; categories: Category[] } }) {
  const { branding } = useSite();
  const { data, loading } = useQuery(async () => {
    const [products, categories] = await Promise.all([api.products.list(), api.categories.list()]);
    return { products: products.filter((p) => p.published), categories };
  }, initial);
  const [qty, setQty] = useState(1);
  const [quote, setQuote] = useState(false);
  const product = data?.products.find((p) => p.slug === slug);

  const productId = product?.id;
  useEffect(() => { if (productId) void api.trackView(productId); }, [productId]);
  useEffect(() => { if (product?.seoTitle) document.title = product.seoTitle; }, [product]);

  if (loading) return <Spinner label="Loading product" />;
  if (!data || !product) return <div className="wrap py-20"><Empty title="Product not found"><Link href="/products" className="btn-primary">Back to products</Link></Empty></div>;

  const category = data.categories.find((c) => c.id === product.categoryId);
  const related = data.products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 3);
  const enquiry = `Hello Titled Solar, I am enquiring about: ${product.name} (quantity: ${qty})`;

  return (
    <div className="wrap py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
        <Link href="/products" className="hover:text-navy">Products</Link>
        {category && <> / <Link href={`/products?category=${category.slug}`} className="hover:text-navy">{category.name}</Link></>}
      </nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <Gallery key={product.id} items={product.images} alt={product.name} />
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">{product.name}</h1>
          <p className="mt-3 font-head text-2xl font-bold text-navy">{formatPrice(product.price)}</p>
          <p className="mt-1 text-sm text-slate-500">{availabilityLabel[product.availability]}</p>
          <p className="mt-5">{product.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <span id="qty" className="text-sm font-medium">Quantity to quote</span>
            <div className="flex items-center rounded-lg border" role="group" aria-labelledby="qty">
              <button type="button" className="p-3" aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="h-4 w-4" /></button>
              <input className="w-14 text-center" inputMode="numeric" aria-label="Quantity" value={qty} onChange={(e) => setQty(Math.min(999, Math.max(1, Number(e.target.value.replace(/\D/g, '')) || 1)))} />
              <button type="button" className="p-3" aria-label="Increase" onClick={() => setQty(Math.min(999, qty + 1))}><Plus className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={() => setQuote(true)}>Request a Quote</button>
            <a className="btn-outline" target="_blank" rel="noreferrer" href={waLink(branding.whatsapp, enquiry)}><MessageCircle className="h-4 w-4 text-green-600" /> WhatsApp Enquiry</a>
          </div>
          {product.specs.length > 0 && (
            <>
              <h2 className="mb-2 mt-10 text-lg font-semibold">Technical specifications</h2>
              <dl className="divide-y rounded-xl border">
                {product.specs.map((s) => <div key={s.label} className="grid grid-cols-2 gap-3 px-4 py-3 text-sm"><dt className="text-slate-500">{s.label}</dt><dd className="font-medium text-midnight">{s.value}</dd></div>)}
              </dl>
            </>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-xl font-bold">Related products</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ProductCard key={p.id} product={p} category={category?.name} />)}</div>
        </section>
      )}
      <Modal open={quote} onClose={() => setQuote(false)} title="Request a quote" wide>
        <EnquiryForm type="quote" subject={`Quote: ${product.name} × ${qty}`} />
      </Modal>
    </div>
  );
}
