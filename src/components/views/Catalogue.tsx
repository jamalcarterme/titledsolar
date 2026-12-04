'use client';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useQuery } from '@/hooks/useQuery';
import { api } from '@/services';
import { ProductCard } from '../cards';
import { Empty, Field, Pagination, Spinner } from '../ui';

const PER_PAGE = 9;
const initial = { q: '', category: '', min: '', max: '', unpriced: true, availability: '', sort: 'featured' };

export function Catalogue() {
  const params = useSearchParams();
  const { data, loading, error } = useQuery(async () => {
    const [products, categories] = await Promise.all([api.products.list(), api.categories.list()]);
    return { products: products.filter((p) => p.published), categories };
  });
  const [f, setF] = useState({ ...initial, category: params.get('category') ?? '' });
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const set = (patch: Partial<typeof initial>) => { setF((s) => ({ ...s, ...patch })); setPage(1); };

  const results = useMemo(() => {
    if (!data) return [];
    const category = data.categories.find((c) => c.slug === f.category);
    const q = f.q.trim().toLowerCase();
    const list = data.products.filter((p) => {
      if (q && !`${p.name} ${p.summary} ${p.specs.map((s) => s.value).join(' ')}`.toLowerCase().includes(q)) return false;
      if (category && p.categoryId !== category.id) return false;
      if (f.availability && p.availability !== f.availability) return false;
      if (p.price == null) return f.unpriced;
      return (!f.min || p.price >= Number(f.min)) && (!f.max || p.price <= Number(f.max));
    });
    // Unpriced items always sort after priced ones.
    const price = (v: number | null, dir: number) => (v == null ? Infinity : v * dir);
    return list.sort((a, b) => {
      if (f.sort === 'name') return a.name.localeCompare(b.name);
      if (f.sort === 'newest') return b.createdAt.localeCompare(a.createdAt);
      if (f.sort === 'price-asc') return price(a.price, 1) - price(b.price, 1) || 0;
      if (f.sort === 'price-desc') return price(a.price, -1) - price(b.price, -1) || 0;
      return Number(b.featured) - Number(a.featured);
    });
  }, [data, f]);

  if (loading) return <Spinner label="Loading products" />;
  if (!data) return <p role="alert" className="wrap py-16 text-red-600">{error}</p>;
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const current = Math.min(page, pages);

  return (
    <div className="wrap grid gap-8 py-10 lg:grid-cols-[240px_1fr]">
      <aside>
        <button type="button" className="btn-outline w-full lg:hidden" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal className="h-4 w-4" /> Filters</button>
        <div className={`${showFilters ? 'block' : 'hidden'} mt-4 space-y-5 lg:mt-0 lg:block`}>
          <Field label="Category">
            <select className="input" value={f.category} onChange={(e) => set({ category: e.target.value })}>
              <option value="">All categories</option>
              {data.categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Min price (₦)"><input className="input" type="number" min={0} value={f.min} onChange={(e) => set({ min: e.target.value })} /></Field>
            <Field label="Max price (₦)"><input className="input" type="number" min={0} value={f.max} onChange={(e) => set({ max: e.target.value })} /></Field>
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.unpriced} onChange={(e) => set({ unpriced: e.target.checked })} /> Include “Contact for Price”</label>
          <Field label="Availability">
            <select className="input" value={f.availability} onChange={(e) => set({ availability: e.target.value })}>
              <option value="">Any</option><option value="in_stock">In stock</option><option value="on_request">On request</option><option value="out_of_stock">Out of stock</option>
            </select>
          </Field>
          <button type="button" className="text-sm font-semibold text-electric" onClick={() => set(initial)}>Reset filters</button>
        </div>
      </aside>
      <div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className="input !pl-9" type="search" placeholder="Search products" aria-label="Search products" value={f.q} onChange={(e) => set({ q: e.target.value })} />
          </div>
          <select className="input sm:w-52" aria-label="Sort" value={f.sort} onChange={(e) => set({ sort: e.target.value })}>
            <option value="featured">Featured first</option><option value="newest">Newest</option><option value="name">Name A–Z</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
          </select>
        </div>
        <p className="my-4 text-sm text-slate-500" aria-live="polite">{results.length} product{results.length === 1 ? '' : 's'}</p>
        {results.length === 0 ? (
          <Empty title="No products match"><button className="btn-outline" onClick={() => set(initial)}>Clear filters</button></Empty>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.slice((current - 1) * PER_PAGE, current * PER_PAGE).map((p) => <ProductCard key={p.id} product={p} category={data.categories.find((c) => c.id === p.categoryId)?.name} />)}
          </div>
        )}
        <Pagination page={current} pages={pages} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
      </div>
    </div>
  );
}
