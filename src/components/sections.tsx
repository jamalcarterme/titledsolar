'use client';
import { MessageCircle, Phone, ShieldCheck, Wrench, Zap, Users } from 'lucide-react';
import Link from 'next/link';
import { useSite } from '@/hooks/useSite';
import { telLink, waLink } from '@/lib/format';
import { Reveal } from './ui';
import { PanelGrid, SunArc } from './ui/Shapes';

const reasons = [
  [Wrench, 'Hands-on installation', 'Our work covers mounting, wiring, protection and commissioning.'],
  [Zap, 'Supply and install', 'Source your panels, inverters and batteries alongside the installation.'],
  [ShieldCheck, 'Protection first', 'Breakers and surge protection are part of a properly built system.'],
  [Users, 'Customer focused', 'We listen to what you need to power before recommending equipment.'],
] as const;

export function WhyChooseUs() {
  return (
    <section className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <Reveal><span className="eyebrow">Why choose us</span><h2 className="h2">Built to keep working</h2></Reveal>
        <ul className="divide-y divide-slate-200">
          {reasons.map(([Icon, title, text], i) => (
            <li key={title}>
              <Reveal delay={i * 0.05} className="flex gap-4 py-5">
                <Icon className={`cta-shake h-6 w-6 shrink-0 text-orange ${i % 2 ? 'cta-shake-b' : ''}`} />
                <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm">{text}</p></div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactCta() {
  const { branding: b, content: c } = useSite();
  return (
    <section className="relative overflow-hidden bg-navy py-14 md:py-20">
      <SunArc className="absolute -bottom-px right-4 w-48 text-sun opacity-25 md:w-80" />
      <PanelGrid className="absolute -left-10 -top-6 w-48 text-electric opacity-30" />
      <Reveal className="wrap relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl"><h2 className="h2 !text-white">{c.ctaHeading}</h2><p className="mt-3 text-slate-200">{c.ctaText}</p></div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Request a Quote</Link>
          <a href={telLink(b.phone)} className="btn-outline"><Phone className="h-4 w-4" /> Call</a>
          <a href={waLink(b.whatsapp)} target="_blank" rel="noreferrer" className="btn-outline"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
        </div>
      </Reveal>
    </section>
  );
}
