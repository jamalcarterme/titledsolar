'use client';
import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useQuery } from '@/hooks/useQuery';
import { useSite } from '@/hooks/useSite';
import { api } from '@/services';
import type { Service } from '@/types';
import { EnquiryForm } from '../EnquiryForm';
import { PageHero } from '../layout/PageHero';
import { ContactCta } from '../sections';
import { Empty, Img, Modal, Reveal, Spinner } from '../ui';

export function ServicesView({ initial }: { initial?: Service[] }) {
  const { content: c } = useSite();
  const { data, loading } = useQuery(() => api.services.list(), initial);
  const [quote, setQuote] = useState('');
  useEffect(() => { if (data && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView(); }, [data]);

  return (
    <>
      <PageHero eyebrow="Services" title={c.servicesHeading} text={c.servicesIntro} />
      {loading && <Spinner />}
      {data?.length === 0 && <div className="wrap py-16"><Empty title="No services listed yet" /></div>}
      {data?.map((s, i) => (
        <section key={s.id} id={s.slug} className={`scroll-mt-20 py-12 md:py-16 ${i % 2 ? 'bg-mist' : ''}`}>
          <Reveal className="wrap grid items-center gap-8 lg:grid-cols-2">
            <Img src={s.image} alt={s.title} className={`clip-corner aspect-[4/3] w-full ${i % 2 ? 'lg:order-2' : ''}`} />
            <div>
              <h2 className="h2">{s.title}</h2>
              <p className="mt-4">{s.description}</p>
              <ul className="mt-5 space-y-2">{s.points.map((p) => <li key={p} className="flex gap-2"><Check className="h-5 w-5 shrink-0 text-orange" />{p}</li>)}</ul>
              <button className="btn-navy mt-6" onClick={() => setQuote(s.title)}>Request this service</button>
            </div>
          </Reveal>
        </section>
      ))}
      <ContactCta />
      <Modal open={!!quote} onClose={() => setQuote('')} title="Request a service" wide>
        <EnquiryForm type="quote" subject={`Service request: ${quote}`} />
      </Modal>
    </>
  );
}
