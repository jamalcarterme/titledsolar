'use client';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { api } from '@/services';
import type { Session } from '@/types';

interface AuthState { session: Session | null; login(email: string, password: string): Promise<void>; logout(): Promise<void> }

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      async login(email, password) { set({ session: await api.auth.login(email, password) }); },
      async logout() {
        try { await api.auth.logout(); } finally { set({ session: null }); }
      },
    }),
    { name: 'titled:session', storage: createJSONStorage(() => localStorage) },
  ),
);

if (typeof window !== 'undefined') window.addEventListener('titled:unauthorized', () => useAuth.setState({ session: null }));
