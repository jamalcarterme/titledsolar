'use client';
import { useSite } from '@/hooks/useSite';
import { PageHero } from '../layout/PageHero';
import { ContactCta, WhyChooseUs } from '../sections';
import { Img, Reveal } from '../ui';

export function AboutView() {
  const { content: c, branding } = useSite();
  return (
    <>
      <PageHero eyebrow="About us" title={branding.companyName} />
      <section className="section">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2">
          <Reveal><h2 className="h2">{c.aboutTitle}</h2><p className="mt-5 text-lg">{c.aboutBody}</p><p className="mt-4">{branding.address}</p></Reveal>
          <Reveal className="grid grid-cols-2 gap-3">
            <Img src={c.aboutImage} alt="Battery cabinets and inverters" className="aspect-[3/4] w-full rounded-xl" />
            <Img src="/media/p6-a.jpg" alt="Solar carport" className="mt-8 aspect-[3/4] w-full rounded-xl" />
          </Reveal>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="wrap grid gap-8 md:grid-cols-2">
          {[['Our mission', c.mission], ['Our vision', c.vision]].map(([t, body]) => (
            <Reveal key={t} className="border-l-4 border-orange pl-6"><h2 className="text-xl font-bold">{t}</h2><p className="mt-3 text-lg">{body}</p></Reveal>
          ))}
        </div>
      </section>
      <WhyChooseUs />
      <ContactCta />
    </>
  );
}
