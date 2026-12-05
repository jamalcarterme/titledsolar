'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@/hooks/useQuery';
import { useSite } from '@/hooks/useSite';
import { telLink } from '@/lib/format';
import { api } from '@/services';
import type { Category, Product, Project, Service } from '@/types';
import Clip from '../motion/Clip';
import Typewriter from '../motion/Typewriter';
import { Showcase } from '../Showcase';
import { ProductCard, ProjectTile } from '../cards';
import { ProjectModal } from '../ProjectModal';
import { ContactCta, WhyChooseUs } from '../sections';
import { BoltDivider, PanelGrid } from '../ui/Shapes';
import { Img, Reveal, Spinner } from '../ui';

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

export function HomeView({ initial }: { initial?: { services: Service[]; products: Product[]; categories: Category[]; projects: Project[] } }) {
  const { content: c } = useSite();
  const { data, loading, error } = useQuery(async () => {
    const [services, products, categories, projects] = await Promise.all([api.services.list(), api.products.list(), api.categories.list(), api.projects.list()]);
    return { services, products, categories, projects };
  }, initial);
  const [open, setOpen] = useState<Project | null>(null);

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

      <Showcase />

      {loading && <Spinner />}
      {error && <p role="alert" className="wrap py-10 text-red-600">{error}</p>}
      {data && (
        <>
          <section className="section bg-mist">
            <div className="wrap">
              <Head eyebrow="Services" title={c.servicesHeading} href="/services" link="All services" />
              <p className="-mt-6 mb-8">{c.servicesIntro}</p>
              <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {data.services.slice(0, 6).map((s, i) => {
                  // A service plays the video of the project its photo comes from, if there is one.
                  const video = data.projects.find((p) => p.images.includes(s.image))?.videos[0];
                  return (
                    <li key={s.id}>
                      <Link href={`/services#${s.slug}`} className="card lift group flex h-full flex-col overflow-hidden">
                        <div className="aspect-[4/3] overflow-hidden bg-mist">
                          {video
                            ? <Clip src={video} poster={s.image} className="h-full w-full transition duration-500 group-hover:scale-105" />
                            : <Img src={s.image} alt={s.title} className="h-full w-full transition duration-500 group-hover:scale-105" />}
                        </div>
                        <div className="flex flex-1 items-start gap-3 p-4">
                          <span className="font-head text-sm font-bold text-orange">{String(i + 1).padStart(2, '0')}</span>
                          <span className="flex-1"><span className="block font-head font-semibold text-midnight">{s.title}</span><span className="text-sm">{s.summary}</span></span>
                          <ArrowRight className="h-5 w-5 shrink-0 text-navy transition group-hover:translate-x-1" />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          <section className="section">
            <div className="wrap">
              <Head eyebrow="Products" title="Featured equipment" href="/products" link="Full catalogue" />
              <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:px-0">
                {data.products.filter((p) => p.published && p.featured).slice(0, 4).map((p) => (
                  <div key={p.id} className="flex w-72 shrink-0 snap-start [&>*]:w-full lg:w-auto">
                    <ProductCard product={p} category={data.categories.find((x) => x.id === p.categoryId)?.name} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section bg-soft">
            <div className="wrap">
              <Head eyebrow="Installations" title="Featured projects" href="/projects" link="View portfolio" />
              <div className="grid auto-rows-[240px] gap-4 md:grid-cols-3">
                {data.projects.filter((p) => p.featured).slice(0, 3).map((p, i) => (
                  <ProjectTile key={p.id} project={p} playVideo onOpen={() => setOpen(p)} className={i === 0 ? 'h-full md:col-span-2 md:row-span-2' : 'h-full'} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}
      <WhyChooseUs />
      <ContactCta />
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </>
  );
}
