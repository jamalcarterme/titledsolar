'use client';
import { create } from 'zustand';

export interface Toast { id: number; message: string; kind: 'success' | 'error' }
interface ToastState { toasts: Toast[]; push(message: string, kind?: Toast['kind']): void; dismiss(id: number): void }

let next = 0;
export const useToast = create<ToastState>((set) => ({
  toasts: [],
  push(message, kind = 'success') {
    const id = ++next;
    set((s) => ({ toasts: [...s.toasts, { id, message, kind }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 4000);
  },
  dismiss(id) { set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })); },
}));
