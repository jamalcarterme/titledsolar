import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/layout/PageHero';
import { ContactCta } from '@/components/sections';
import { landings } from '@/lib/landing';
import { pageMeta, SITE_URL } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => landings.map((l) => ({ topic: l.slug }));

const find = (slug: string) => landings.find((l) => l.slug === slug);

export function generateMetadata({ params }: { params: { topic: string } }): Metadata {
  const l = find(params.topic);
  return l ? pageMeta(`/${l.slug}`, l.title, l.summary) : {};
}

export default function Page({ params }: { params: { topic: string } }) {
  const l = find(params.topic);
  if (!l) notFound();
  const schema = [
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: l.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', ''], ['Services', '/services'], [l.title, `/${l.slug}`]].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })) },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero eyebrow="Services" title={l.title} text={l.summary} />
      <article className="wrap grid gap-10 py-12 lg:grid-cols-2">
        <div>
          {l.body.map((p) => <p key={p} className="mb-4 text-lg">{p}</p>)}
          <h2 className="mb-4 mt-8 text-2xl font-bold">Common questions</h2>
          {l.faqs.map((f) => <div key={f.q} className="mb-5"><h3 className="font-semibold">{f.q}</h3><p className="mt-1">{f.a}</p></div>)}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">Request a Quote</Link>
            <Link href="/projects" className="btn-outline">See our projects</Link>
            {['inverter-installation-nigeria', 'lithium-battery-nigeria', 'solar-installation-nigeria'].includes(l.slug) && <Link href="/load-calculator" className="btn-outline">Calculate my load</Link>}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={l.image} alt={l.title} className="clip-corner aspect-[4/3] w-full object-cover" />
      </article>
      <ContactCta />
    </>
  );
}
