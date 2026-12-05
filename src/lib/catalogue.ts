import * as seed from '@/mocks/data';
import type { Category, Product, Project, Service } from '@/types';

/** Server-side lists for SEO: the live backend, or the bundled data if it cannot be reached. */
async function list<T>(path: string, fallback: T[]): Promise<T[]> {
  if (process.env.NEXT_PUBLIC_API_URL === '') return fallback;
  const backend = (process.env.BACKEND_URL || 'https://titledsolar.onrender.com').replace(/\/$/, '');
  try {
    const res = await fetch(`${backend}/${path}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    const data = res.ok ? await res.json() : null;
    return Array.isArray(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

export const seoProducts = () => list<Product>('products', seed.products);
export const seoCategories = () => list<Category>('categories', seed.categories);
export const seoProjects = () => list<Project>('projects', seed.projects);
export const seoServices = () => list<Service>('services', seed.services);
