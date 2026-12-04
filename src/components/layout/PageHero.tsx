import { Reveal } from '../ui';

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="border-b-4 border-orange bg-midnight py-14 md:py-20">
      <Reveal className="wrap">
        <span className="eyebrow !text-sun">{eyebrow}</span>
        <h1 className="max-w-2xl text-3xl font-bold !text-white md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-xl text-slate-300">{text}</p>}
      </Reveal>
    </section>
  );
}
