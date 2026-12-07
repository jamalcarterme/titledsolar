'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { homeProducts, homeProjects, homeServices, type HomeMedia } from '@/lib/homeMedia';
import { useSite } from '@/hooks/useSite';
import { telLink, waLink } from '@/lib/format';
import Clip from '../motion/Clip';
import Typewriter from '../motion/Typewriter';
import { ContactCta, WhyChooseUs } from '../sections';
import { BoltDivider, PanelGrid } from '../ui/Shapes';
import { Img, Reveal } from '../ui';

const words = ['homes', 'offices', 'businesses', 'estates'];

function Hero() {
  const { content: c, branding } = useSite();
  const [i, setI] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600); return () => clearInterval(t); }, []);
  useEffect(() => setFailed(false), [c.heroVideo]);
  // Type after the welcome screen, and again each time the hero scrolls back into view.
  const hero = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const on = () => setReady(true);
    if (document.documentElement.hasAttribute('data-pre-done')) on();
    window.addEventListener('titled:pre-done', on);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (hero.current) io.observe(hero.current);
    return () => { window.removeEventListener('titled:pre-done', on); io.disconnect(); };
  }, []);
  return (
    <section ref={hero} className="relative isolate overflow-hidden bg-midnight">
      <Img src={c.heroImage} alt="" eager className="animate-bg-drift absolute inset-0 -z-20 h-full w-full" />
      {c.heroVideo && !failed && (
        <video key={c.heroVideo} className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden" autoPlay muted loop playsInline poster={c.heroImage} src={c.heroVideo} onError={() => setFailed(true)} />
      )}
      <div className="absolute inset-0 -z-10 bg-midnight/70 lg:bg-gradient-to-r lg:from-midnight lg:via-midnight/65 lg:to-midnight/10" />
      <PanelGrid className="absolute right-4 top-6 w-28 text-sun opacity-40 md:right-12 md:w-64" />
      <BoltDivider />
      <div className="wrap relative flex min-h-[78vh] flex-col justify-center py-16">
        <Reveal className="max-w-2xl">
          <p className="mb-4 flex h-6 items-center gap-1.5 text-sm font-semibold uppercase tracking-widest text-sun">
            Power for
            <AnimatePresence mode="wait">
              <motion.span key={i} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>{words[i]}</motion.span>
            </AnimatePresence>
          </p>
          <h1 className="text-4xl font-extrabold leading-tight !text-white md:text-6xl"><Typewriter active={ready && inView} text={c.heroHeading} delay={300} speed={40} /></h1>
          <Typewriter as="p" active={ready && inView} text={c.heroDescription} delay={300 + c.heroHeading.length * 40} speed={14} className="mt-5 block max-w-lg text-lg text-slate-200" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="btn-primary">Browse products <ArrowRight className="h-4 w-4" /></Link>
            <a href={telLink(branding.phone)} className="btn-outline"><Phone className="h-4 w-4" /> Call us</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const Head = ({ eyebrow, title, href, link }: { eyebrow: string; title: string; href: string; link: string }) => (
  <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
    <div><span className="eyebrow">{eyebrow}</span><h2 className="h2">{title}</h2></div>
    <Link href={href} className="inline-flex items-center gap-1 font-semibold text-electric">{link} <ArrowRight className="h-4 w-4" /></Link>
  </Reveal>
);

/** Three picture or video cards in a row. */
function MediaRow({ items, enquire }: { items: HomeMedia[]; enquire?: boolean }) {
  const { branding } = useSite();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((m) => (
        <li key={m.title} className="card lift group flex flex-col overflow-hidden">
          <Link href={m.href} className="block aspect-[4/3] overflow-hidden bg-mist">
            {m.video
              ? <Clip src={m.video} poster={m.image} className="h-full w-full transition duration-500 group-hover:scale-105" />
              : <Img src={m.image} alt={m.title} className="h-full w-full transition duration-500 group-hover:scale-105" />}
          </Link>
          <div className="flex flex-1 flex-col p-4">
            <h3 className="font-semibold"><Link href={m.href}>{m.title}</Link></h3>
            <p className="mt-1 text-sm">{m.text}</p>
            {enquire && (
              <a className="btn-primary btn-sm mt-4" target="_blank" rel="noreferrer" href={waLink(branding.whatsapp, `Hello Titled Solar, I am enquiring about: ${m.title}`)}>
                <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function HomeView() {
  const { content: c } = useSite();
  return (
    <>
      <Hero />
      <section className="section">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Who we are</span><h2 className="h2">{c.aboutTitle}</h2>
            <p className="mt-5 text-lg">{c.aboutBody}</p>
            <Link href="/about" className="btn-navy mt-7">About us</Link>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <Img src={c.aboutImage} alt="Inverter and battery installation" className="clip-corner relative aspect-[4/3] w-full" />
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap">
          <Head eyebrow="Services" title={c.servicesHeading} href="/services" link="All services" />
          <MediaRow items={homeServices} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Head eyebrow="Products" title="Featured equipment" href="/products" link="Full catalogue" />
          <MediaRow items={homeProducts} enquire />
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap">
          <Head eyebrow="Installations" title="Featured projects" href="/projects" link="View portfolio" />
          <MediaRow items={homeProjects} />
        </div>
      </section>

      <section className="section">
        <div className="wrap flex flex-col items-start gap-5 rounded-2xl bg-midnight p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <span className="eyebrow !text-sun">Free tool</span>
            <h2 className="text-2xl font-bold !text-white md:text-3xl">Not sure what size inverter you need?</h2>
            <p className="mt-2 max-w-xl text-slate-300">Add your appliances, including air conditioners, and get an estimated inverter size and battery capacity in a minute.</p>
          </div>
          <Link href="/load-calculator" className="btn-primary shrink-0">Use the load calculator</Link>
        </div>
      </section>

      <WhyChooseUs />
      <ContactCta />
    </>
  );
}
