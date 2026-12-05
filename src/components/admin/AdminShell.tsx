'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, ExternalLink, LogOut, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { env } from '@/config/env';
import { adminNav } from '@/config/nav';
import { useSite } from '@/hooks/useSite';
import { formatDate } from '@/lib/format';
import { api } from '@/services';
import { useAuth } from '@/store/auth';
import type { Message } from '@/types';
import { Spinner } from '../ui';

function Sidebar({ path, onNavigate }: { path: string; onNavigate?(): void }) {
  return (
    <nav aria-label="Admin" className="space-y-1 p-3">
      {adminNav.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} onClick={onNavigate} aria-current={path === href ? 'page' : undefined}
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${path === href ? 'bg-orange text-midnight' : 'text-slate-300 hover:bg-white/10'}`}>
          <Icon className="h-4 w-4" /> {label}
        </Link>
      ))}
    </nav>
  );
}

/** Client-side route guard. This is UX only; the backend must authorise every request. */
export function AdminShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  useSite();
  const { session, logout } = useAuth();
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const [bell, setBell] = useState(false);
  const [unread, setUnread] = useState<Message[]>([]);

  useEffect(() => setReady(true), []);
  useEffect(() => { if (ready && !session) router.replace('/admin/login'); }, [ready, session, router]);
  useEffect(() => {
    setBell(false);
    if (session) api.auth.check().catch(() => undefined);
    if (session) api.messages.list().then((m) => setUnread(m.filter((x) => x.status === 'new'))).catch(() => setUnread([]));
  }, [path, session]);

  if (!ready || !session) return <Spinner label="Checking session" />;
  const current = adminNav.find((n) => n.href === path)?.label ?? 'Admin';

  return (
    <div className="min-h-screen bg-mist lg:pl-60">
      <aside className="fixed inset-y-0 left-0 hidden w-60 overflow-y-auto bg-midnight lg:block">
        <p className="px-6 py-5 font-head font-bold text-white">Titled <span className="text-orange">Solar</span></p>
        <Sidebar path={path} />
      </aside>
      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-50 bg-black/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)}>
            <motion.aside className="h-full w-64 overflow-y-auto bg-midnight" initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }} onClick={(e) => e.stopPropagation()}>
              <button className="ml-auto block p-4 text-white" aria-label="Close menu" onClick={() => setMenu(false)}><X /></button>
              <Sidebar path={path} onNavigate={() => setMenu(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-1 border-b bg-white px-3 sm:px-6">
        <button className="p-2 lg:hidden" aria-label="Open menu" onClick={() => setMenu(true)}><Menu /></button>
        <nav aria-label="Breadcrumb" className="mr-auto truncate text-sm text-slate-500"><span className="hidden sm:inline">Admin / </span><span className="font-semibold text-midnight">{current}</span></nav>
        <Link href="/" target="_blank" className="p-2" aria-label="View website"><ExternalLink className="h-5 w-5" /></Link>
        <div className="relative">
          <button className="relative p-2" aria-label={`Notifications: ${unread.length} new`} aria-expanded={bell} onClick={() => setBell(!bell)}>
            <Bell className="h-5 w-5" />
            {unread.length > 0 && <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange px-1 text-[10px] font-bold text-midnight">{unread.length}</span>}
          </button>
          {bell && (
            <div className="card fixed inset-x-3 top-16 p-2 sm:absolute sm:inset-x-auto sm:right-0 sm:top-11 sm:w-72">
              {unread.length === 0 ? <p className="p-3 text-sm">No new notifications</p> : unread.slice(0, 5).map((m) => (
                <Link key={m.id} href="/admin/messages" className="block rounded-lg p-3 text-sm hover:bg-mist"><b>{m.name}</b>: {m.subject}<span className="block text-xs text-slate-500">{formatDate(m.createdAt)}</span></Link>
              ))}
            </div>
          )}
        </div>
        <button className="p-2" aria-label="Log out" onClick={() => void logout()}><LogOut className="h-5 w-5" /></button>
      </header>
      {env.useMocks && <p className="bg-sun/20 px-4 py-2 text-xs text-midnight">Demo mode: sample data, saved only in this browser. No real security until a backend is connected.</p>}
      <motion.main key={path} className="mx-auto max-w-6xl p-4 sm:p-6" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{children}</motion.main>
    </div>
  );
}
