'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { landings } from '@/lib/landing';
import { Facebook, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { publicNav } from '@/config/nav';
import { useSite } from '@/hooks/useSite';
import { telLink, waLink } from '@/lib/format';
import { useAuth } from '@/store/auth';

export function Logo() {
  const { branding } = useSite();
  /* Pixel crops of the official logo (mark + wordmark), shown side by side without distortion. */
  /* eslint-disable @next/next/no-img-element */
  return (
    <span className="flex items-center gap-2">
      {branding.logo
        ? <img src={branding.logo} alt={branding.companyName} className="h-12 w-auto" />
        : <><img src="/brand/mark.png" alt="" className="h-11 w-auto" /><img src="/brand/wordmark.png" alt={branding.companyName} className="h-8 w-auto" /></>}
    </span>
  );
}

/** "Login", or "Dashboard" once signed in. */
function useOwnerLink() {
  const session = useAuth((s) => s.session);
  const [mounted, setMounted] = useState(false); // avoids a server/client render mismatch
  useEffect(() => setMounted(true), []);
  return mounted && session
    ? { href: '/admin/dashboard', label: 'Dashboard' }
    : { href: '/admin/login', label: 'Login' };
}

export function Header() {
  const owner = useOwnerLink();
  const path = usePathname();
  const { branding } = useSite();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white">
      <div className="wrap flex h-16 items-center justify-between lg:h-20">
        <Link href="/" aria-label="Home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {publicNav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? 'page' : undefined} className={`relative py-2 text-sm font-medium ${active(n.href) ? 'text-navy' : 'text-slate-600 hover:text-navy'}`}>
              {n.label}
              {active(n.href) && <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-orange" />}
            </Link>
          ))}
          <a className="btn-primary" href={telLink(branding.phone)}><Phone className="h-4 w-4" /> {branding.phone}</a>
          <Link href={owner.href} className="btn-outline !px-3">{owner.label}</Link>
        </nav>
        <div className="flex items-center gap-1 lg:hidden">
        <Link href={owner.href} className="rounded-lg p-2 text-sm font-semibold text-navy">{owner.label}</Link>
        <button type="button" className="rounded-lg p-2" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Mobile" className="overflow-hidden border-t lg:hidden" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}>
            <div className="wrap flex flex-col py-2">
              {publicNav.map((n) => <Link key={n.href} href={n.href} className={`border-b border-slate-100 py-3 font-medium ${active(n.href) ? 'text-orange' : 'text-midnight'}`}>{n.label}</Link>)}
              <a className="btn-primary my-3" href={telLink(branding.phone)}><Phone className="h-4 w-4" /> Call {branding.phone}</a>
              <Link href={owner.href} className="btn-outline mb-3">{owner.label}</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  const owner = useOwnerLink();
  const { branding: b, content: c } = useSite();
  return (
    <footer className="bg-midnight pb-24 pt-14 text-sm text-slate-300">
      <div className="wrap grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1.3fr]">
        <div>
          <span className="inline-block rounded-xl bg-white p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.logo || '/brand/logo.png'} alt={b.companyName} className="w-32" />
          </span>
          <p className="mt-4">{c.footerText}</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Explore</h4>
          <ul className="space-y-2">{publicNav.map((n) => <li key={n.href}><Link className="hover:text-sun" href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Follow</h4>
          {c.facebookUrl && <a className="flex items-center gap-2 hover:text-sun" href={c.facebookUrl} target="_blank" rel="noreferrer"><Facebook className="h-4 w-4" /> {c.facebookName}</a>}
          {c.instagramUrl && <a className="mt-2 block hover:text-sun" href={c.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>}
        </div>
        <address className="space-y-3 not-italic">
          <h4 className="font-semibold text-white">Contact</h4>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-orange" />{b.address}</p>
          <a className="flex gap-2 hover:text-sun" href={telLink(b.phone)}><Phone className="h-4 w-4 text-orange" />{b.phone}</a>
          <a className="flex gap-2 hover:text-sun" href={waLink(b.whatsapp)} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4 text-orange" />WhatsApp {b.whatsapp}</a>
          {b.email && <a className="block hover:text-sun" href={`mailto:${b.email}`}>{b.email}</a>}
        </address>
      </div>
      <nav aria-label="Popular services" className="wrap mt-10 flex flex-wrap gap-x-5 gap-y-2">
        <Link href="/load-calculator" className="font-semibold text-sun hover:underline">Inverter Load Calculator</Link>
        {landings.map((l) => <Link key={l.slug} href={`/${l.slug}`} className="hover:text-sun">{l.title}</Link>)}
      </nav>
      <p className="wrap mt-6 border-t border-white/10 pt-6 text-xs text-slate-400">© {new Date().getFullYear()} {b.companyName} · <Link href={owner.href} className="underline hover:text-sun">{owner.label}</Link></p>
    </footer>
  );
}

export function FloatingButtons() {
  const { branding } = useSite();
  return (
    <>
      <a href={telLink(branding.phone)} aria-label={`Call ${branding.phone}`} className="fixed bottom-5 left-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-orange text-white shadow-lg">
        <span aria-hidden className="ring-wave absolute inset-0 rounded-full bg-orange" />
        <Phone className="ring-icon relative h-6 w-6" />
      </a>
      <motion.a href={waLink(branding.whatsapp)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6, type: 'spring' }} whileHover={{ scale: 1.08 }}>
        <MessageCircle className="h-7 w-7" />
      </motion.a>
    </>
  );
}
