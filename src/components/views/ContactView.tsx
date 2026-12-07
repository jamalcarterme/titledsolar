'use client';
import { Facebook, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSite } from '@/hooks/useSite';
import { telLink, waLink } from '@/lib/format';
import { EnquiryForm } from '../EnquiryForm';
import { PageHero } from '../layout/PageHero';

export function ContactView() {
  const { branding: b, content: c } = useSite();
  const rows = [
    { icon: Phone, label: 'Phone', value: b.phone, href: telLink(b.phone) },
    { icon: MessageCircle, label: 'WhatsApp', value: b.whatsapp, href: waLink(b.whatsapp) },
    { icon: MapPin, label: 'Head office', value: b.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}` },
    { icon: Facebook, label: 'Facebook', value: c.facebookName, href: c.facebookUrl },
  ].filter((r) => r.href);
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us" text="Call, chat or send a message." />
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <ul className="divide-y rounded-xl border">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex gap-4 p-4 hover:bg-mist">
                  <Icon className="h-6 w-6 shrink-0 text-orange" />
                  <span><span className="block text-xs text-slate-500">{label}</span><span className="font-medium text-midnight">{value}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a className="btn-navy" href={telLink(b.phone)}><Phone className="h-4 w-4" /> Call now</a>
            <a className="btn-primary" href={waLink(b.whatsapp)} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
          </div>
        </div>
        <div><h2 className="mb-5 text-2xl font-bold">Send a message</h2><EnquiryForm /></div>
      </div>
      <iframe title="Map of our office area" loading="lazy" className="h-80 w-full border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent(b.address)}&z=15&output=embed`} />
    </>
  );
}
