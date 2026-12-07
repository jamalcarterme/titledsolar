'use client';
import { useEffect } from 'react';
import { create } from 'zustand';
import { branding, content } from '@/mocks/data';
import { CALL_NUMBER, WHATSAPP_NUMBER } from '@/lib/format';
import { api } from '@/services';
import type { Branding, SiteContent } from '@/types';

interface SiteState { content: SiteContent; branding: Branding; loaded: boolean; load(force?: boolean): Promise<void> }

const rgb = (hex: string) => (/^#[0-9a-f]{6}$/i.test(hex) ? [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ') : '');

/** Editable site content and branding, shared across the app. Defaults render before the first fetch. */
export const useSiteStore = create<SiteState>((set, get) => ({
  content, branding, loaded: false,
  async load(force) {
    if (get().loaded && !force) return;
    try {
      const [c, b] = await Promise.all([api.content.get(), api.branding.get()]);
      set({ content: c, branding: { ...b, phone: CALL_NUMBER, whatsapp: WHATSAPP_NUMBER }, loaded: true });
    } catch { set({ loaded: true }); }
  },
}));

export function useSite() {
  const state = useSiteStore();
  const { load, branding: b } = state;
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const root = document.documentElement.style;
    ([['--navy', b.primary], ['--orange', b.secondary], ['--sun', b.accent]] as const)
      .forEach(([k, v]) => { const c = rgb(v); if (c) root.setProperty(k, c); });
    const icon = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (icon && b.favicon) icon.href = b.favicon;
  }, [b]);
  return state;
}
