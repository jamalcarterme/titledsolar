import { Reveal } from '../ui';
import { PanelGrid, SunArc } from '../ui/Shapes';

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden border-b-4 border-orange bg-midnight py-14 md:py-20">
      <PanelGrid className="absolute -right-6 top-4 w-40 text-electric opacity-30 md:right-10 md:w-72" />
      <SunArc className="absolute -bottom-px right-8 w-32 text-orange opacity-70 md:right-80 md:w-48" />
      <Reveal className="wrap relative">
        <span className="eyebrow !text-sun">{eyebrow}</span>
        <h1 className="max-w-2xl text-3xl font-bold !text-white md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-xl text-slate-300">{text}</p>}
      </Reveal>
    </section>
  );
}
