/**
 * The only data entry point for the UI. With NEXT_PUBLIC_API_URL set, REST calls are used;
 * otherwise the mock implementations below. UI components never need to change.
 */
import { env } from '@/config/env';
import * as seed from '@/mocks/data';
import type { Branding, Category, Entity, Message, Product, Project, Service, Session, SiteContent } from '@/types';
import { http } from './http';
import { delay, read, write } from './mockDb';

export interface Resource<T extends Entity> {
  list(): Promise<T[]>;
  create(data: Omit<T, 'id' | 'createdAt'>): Promise<T>;
  update(id: string, data: Partial<T>): Promise<T>;
  remove(id: string): Promise<void>;
}

const uid = () => Math.random().toString(36).slice(2, 10);

function resource<T extends Entity>(name: string, initial: T[]): Resource<T> {
  if (!env.useMocks) {
    return {
      list: () => http<T[]>(`/${name}`),
      create: (d) => http<T>(`/${name}`, { method: 'POST', body: JSON.stringify(d) }),
      update: (id, d) => http<T>(`/${name}/${id}`, { method: 'PATCH', body: JSON.stringify(d) }),
      remove: (id) => http<void>(`/${name}/${id}`, { method: 'DELETE' }),
    };
  }
  const all = () => read<T[]>(name, initial);
  return {
    async list() { await delay(); return all(); },
    async create(d) {
      await delay();
      const item = { ...d, id: uid(), createdAt: new Date().toISOString() } as T;
      write(name, [item, ...all()]);
      return item;
    },
    async update(id, d) {
      await delay();
      const items = all().map((x) => (x.id === id ? { ...x, ...d } : x));
      write(name, items);
      return items.find((x) => x.id === id) as T;
    },
    async remove(id) { await delay(); write(name, all().filter((x) => x.id !== id)); },
  };
}

function singleton<T extends object>(name: string, initial: T) {
  return {
    async get(): Promise<T> {
      if (!env.useMocks) return http<T>(`/${name}`);
      return { ...initial, ...read<Partial<T>>(name, {}) };
    },
    async update(data: T): Promise<T> {
      if (!env.useMocks) return http<T>(`/${name}`, { method: 'PUT', body: JSON.stringify(data) });
      await delay();
      write(name, data);
      return data;
    },
  };
}

const fileToDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result));
  r.onerror = () => reject(new Error('Could not read file'));
  r.readAsDataURL(file);
});

/** Downscales large photos so they fit in demo-mode browser storage. */
async function shrinkImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1000 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not process image');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

export const api = {
  products: resource<Product>('products', seed.products),
  categories: resource<Category>('categories', seed.categories),
  projects: resource<Project>('projects', seed.projects),
  services: resource<Service>('services', seed.services),
  messages: resource<Message>('messages', seed.messages),
  content: singleton<SiteContent>('content', seed.content),
  branding: singleton<Branding>('branding', seed.branding),
  /** Counts a product page view (live mode only). */
  async trackView(id: string): Promise<void> {
    if (!env.useMocks) await http(`/products/${id}/view`, { method: 'POST' }).catch(() => undefined);
  },
  analytics: {
    async get(): Promise<typeof seed.sampleAnalytics> {
      return env.useMocks ? seed.sampleAnalytics : http('/analytics');
    },
  },
  media: {
    /** Returns a URL for the uploaded file. */
    async upload(file: File): Promise<string> {
      if (!env.useMocks) {
        // The API signs the request; the file goes straight to Cloudinary.
        const resourceType = file.type.startsWith('video/') ? 'video' : 'image';
        const maxMb = resourceType === 'video' ? 100 : 10;
        if (file.size > maxMb * 1024 * 1024) throw new Error(`File is too large (max ${maxMb} MB)`);
        const { url, fields } = await http<{ url: string; fields: Record<string, string | number> }>('/media/signature', { method: 'POST', body: JSON.stringify({ resourceType }) });
        const body = new FormData();
        Object.entries(fields).forEach(([k, v]) => body.append(k, String(v)));
        body.append('file', file);
        const res = await fetch(url, { method: 'POST', body });
        if (!res.ok) throw new Error('Upload failed');
        return ((await res.json()) as { secure_url: string }).secure_url;
      }
      if (file.type.startsWith('video/')) return `${URL.createObjectURL(file)}#video`; // demo: this tab only
      if (file.size > 200_000) return shrinkImage(file);
      return fileToDataUrl(file);
    },
  },
  auth: {
    /** DEMO ONLY in mock mode: provides no security. Real checks must happen on the server. */
    async login(email: string, password: string): Promise<Session> {
      if (!env.useMocks) return http<Session>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      await delay(400);
      return { token: 'demo-session', user: { name: 'Demo Admin', email } };
    },
    /** Rejects with a 401 (which signs the user out) if the server session has ended. */
    async check(): Promise<void> {
      if (!env.useMocks) await http('/auth/me');
    },
    async logout(): Promise<void> {
      if (!env.useMocks) await http<void>('/auth/logout', { method: 'POST' });
    },
  },
};
