'use client';
import { useState } from 'react';
import { gallery } from '@/lib/gallery';
import { Img, Modal } from './ui';

const groups = ['All', ...Array.from(new Set(gallery.map((g) => g.group)))];

/** Photos and video bundled with the site, so they show whatever the backend holds. */
export function Showcase() {
  const [group, setGroup] = useState('All');
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<(typeof gallery)[number] | null>(null);
  // "All" starts with a few from each group rather than only the first group.
  const shown = group !== 'All' ? gallery.filter((g) => g.group === group)
    : groups.slice(1).flatMap((name) => gallery.filter((g) => g.group === name).slice(0, 3));
  const list = all && group === 'All' ? gallery : shown;

  return (
    <section className="section bg-mist">
      <div className="wrap">
        <span className="eyebrow">Gallery</span>
        <h2 className="h2 mb-6">Our products and installations</h2>
        <div className="mb-8 grid items-center gap-6 md:grid-cols-[280px_1fr]">
          <video className="mx-auto aspect-[9/16] w-full max-w-[280px] rounded-xl bg-midnight object-cover" src="/videos/gennex.mp4" poster="/videos/gennex.jpg" controls playsInline preload="none" aria-label="Video of Gennex inverters with batteries" />
          <p className="text-lg">Watch an inverter and battery setup, then browse photos of panels, batteries, inverters and installations.</p>
        </div>
        <div role="group" aria-label="Filter photos" className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {groups.map((g) => <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={`${group === g ? 'btn-navy' : 'btn-outline'} btn-sm shrink-0`}>{g}</button>)}
        </div>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {list.map((p) => (
            <li key={p.src}>
              <button type="button" onClick={() => setOpen(p)} className="lift group block aspect-square w-full overflow-hidden rounded-xl bg-white">
                <Img src={p.src} alt={p.alt} className="h-full w-full transition duration-500 group-hover:scale-105" />
              </button>
            </li>
          ))}
        </ul>
        {group === 'All' && <button type="button" className="btn-primary mt-6" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${gallery.length} photos`}</button>}
      </div>
      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.alt ?? ''} wide>
        {open && <img src={open.src} alt={open.alt} className="max-h-[70vh] w-full object-contain" />}
      </Modal>
    </section>
  );
}
