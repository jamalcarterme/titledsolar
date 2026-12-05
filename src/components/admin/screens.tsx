'use client';
import { Eye, EyeOff, Star } from 'lucide-react';
import { useQuery } from '@/hooks/useQuery';
import { availabilityLabel, formatDate, formatPrice } from '@/lib/format';
import { categorySchema, productSchema, projectSchema, serviceSchema } from '@/lib/schemas';
import { slugify } from '@/mocks/data';
import { api } from '@/services';
import type { Category, Product, Project, Service } from '@/types';
import { Img, Spinner } from '../ui';
import { IconButton } from './DataTable';
import { ResourceManager } from './ResourceManager';

const Named = ({ image, name }: { image: string; name: string }) => (
  <span className="flex items-center justify-end gap-3 md:justify-start"><Img src={image} alt="" className="h-10 w-10 rounded-lg" /><span className="font-medium text-midnight">{name}</span></span>
);

export function ProductsScreen() {
  const { data: categories } = useQuery(() => api.categories.list());
  if (!categories) return <Spinner />;
  const options = categories.map((c) => ({ value: c.id, label: c.name }));
  return (
    <ResourceManager<Product>
      title="Products" noun="Product" resource={api.products} schema={productSchema} searchText={(p) => p.name}
      filter={{ label: 'Category', options, test: (p, v) => p.categoryId === v }}
      blank={{ name: '', categoryId: '', summary: '', description: '', price: null, availability: 'on_request', stock: 0, images: [], specs: [], published: false, featured: false, seoTitle: '', seoDescription: '', views: 0 }}
      prepare={(v, old) => ({ ...v, slug: old?.slug ?? `${slugify(v.name)}-${Date.now().toString(36).slice(-4)}` })}
      columns={[
        { header: 'Product', cell: (p) => <Named image={p.images[0]} name={p.name} /> },
        { header: 'Price', cell: (p) => formatPrice(p.price) },
        { header: 'Inventory', cell: (p) => `${availabilityLabel[p.availability]} (${p.stock})` },
        { header: 'Status', cell: (p) => `${p.published ? 'Published' : 'Draft'}${p.featured ? ' · Featured' : ''}` },
      ]}
      rowActions={(p, update) => (
        <>
          <IconButton label={p.published ? 'Unpublish' : 'Publish'} onClick={() => update({ published: !p.published })}>{p.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}</IconButton>
          <IconButton label={p.featured ? 'Remove from featured' : 'Mark as featured'} onClick={() => update({ featured: !p.featured })}><Star className={`h-4 w-4 ${p.featured ? 'fill-sun text-sun' : ''}`} /></IconButton>
        </>
      )}
      fields={[
        { name: 'name', label: 'Name', section: 'Basics' },
        { name: 'categoryId', label: 'Category', type: 'select', options },
        { name: 'summary', label: 'Short summary' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'images', label: 'Product images', type: 'images' },
        { name: 'price', label: 'Price (₦)', type: 'price', hint: 'Leave empty to show “Contact for Price”.', section: 'Pricing and inventory' },
        { name: 'availability', label: 'Availability', type: 'select', options: Object.entries(availabilityLabel).map(([value, label]) => ({ value, label })) },
        { name: 'stock', label: 'Stock quantity', type: 'number' },
        { name: 'specs', label: 'Technical specifications', type: 'specs', section: 'Specifications' },
        { name: 'published', label: 'Published', type: 'toggle', section: 'Visibility' },
        { name: 'featured', label: 'Featured on homepage', type: 'toggle' },
        { name: 'seoTitle', label: 'SEO title', section: 'SEO' },
        { name: 'seoDescription', label: 'SEO description', type: 'textarea' },
      ]}
    />
  );
}

export function CategoriesScreen() {
  return (
    <ResourceManager<Category>
      title="Categories" noun="Category" resource={api.categories} schema={categorySchema} searchText={(c) => c.name}
      blank={{ name: '', description: '', image: '' }} prepare={(v, old) => ({ ...v, slug: old?.slug ?? slugify(v.name) })}
      columns={[{ header: 'Category', cell: (c) => <Named image={c.image} name={c.name} /> }, { header: 'Description', cell: (c) => c.description }]}
      fields={[{ name: 'name', label: 'Name' }, { name: 'description', label: 'Description', type: 'textarea' }, { name: 'image', label: 'Image', type: 'image' }]}
    />
  );
}

const projectCategories = ['Inverter & Battery', 'Panel Mounting', 'Solar Carport', 'Electrical Works'];

export function ProjectsScreen() {
  const options = projectCategories.map((c) => ({ value: c, label: c }));
  return (
    <ResourceManager<Project>
      title="Projects" noun="Project" resource={api.projects} schema={projectSchema} searchText={(p) => `${p.title} ${p.location}`}
      filter={{ label: 'Category', options, test: (p, v) => p.category === v }}
      blank={{ title: '', category: '', description: '', location: '', completedOn: '', images: [], videos: [], featured: false }}
      columns={[
        { header: 'Project', cell: (p) => <Named image={p.images[0]} name={p.title} /> },
        { header: 'Category', cell: (p) => p.category },
        { header: 'Completed', cell: (p) => formatDate(p.completedOn) || '—' },
        { header: 'Media', cell: (p) => `${p.images.length} photos, ${p.videos.length} videos` },
      ]}
      fields={[
        { name: 'title', label: 'Title' }, { name: 'category', label: 'Category', type: 'select', options },
        { name: 'description', label: 'Description', type: 'textarea' }, { name: 'location', label: 'Location' },
        { name: 'completedOn', label: 'Completion date', type: 'date' }, { name: 'images', label: 'Images', type: 'images' },
        { name: 'videos', label: 'Videos', type: 'videos', hint: 'In demo mode, uploaded videos last only until the page is reloaded.' },
        { name: 'featured', label: 'Featured on homepage', type: 'toggle' },
      ]}
    />
  );
}

export function ServicesScreen() {
  return (
    <ResourceManager<Service>
      title="Services" noun="Service" resource={api.services} schema={serviceSchema} searchText={(s) => s.title}
      blank={{ title: '', summary: '', description: '', points: [], image: '' }}
      prepare={(v, old) => ({ ...v, slug: old?.slug ?? slugify(v.title), points: v.points.map((x: string) => x.trim()).filter(Boolean) })}
      columns={[{ header: 'Service', cell: (s) => <Named image={s.image} name={s.title} /> }, { header: 'Summary', cell: (s) => s.summary }]}
      fields={[
        { name: 'title', label: 'Title' }, { name: 'summary', label: 'Summary' }, { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'points', label: 'Key points (one per line)', type: 'lines' }, { name: 'image', label: 'Image', type: 'image' },
      ]}
    />
  );
}
