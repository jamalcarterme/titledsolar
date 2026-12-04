'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useState } from 'react';
import { Img } from '.';

const isVideo = (s: string) => /\.(mp4|webm|mov)($|\?|#)|#video$|^data:video/i.test(s);
const poster = (s: string) => (s.startsWith('/videos/') ? s.replace(/\.mp4$/, '.jpg') : undefined);

/** Image and video gallery with thumbnails. */
export function Gallery({ items, alt }: { items: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const index = Math.min(i, Math.max(items.length - 1, 0));
  const current = items[index] ?? '';
  const go = (d: number) => setI((index + d + items.length) % items.length);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-midnight">
        <AnimatePresence mode="wait">
          <motion.div key={current} className="h-full w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {isVideo(current)
              ? <video src={current} poster={poster(current)} controls playsInline preload="metadata" className="h-full w-full object-contain" />
              : <Img src={current} alt={`${alt} (${index + 1} of ${items.length})`} eager className="h-full w-full !object-contain" />}
          </motion.div>
        </AnimatePresence>
        {items.length > 1 && ([[-1, 'left-2', ChevronLeft, 'Previous'], [1, 'right-2', ChevronRight, 'Next']] as const).map(([d, pos, Icon, label]) => (
          <button key={label} type="button" aria-label={label} onClick={() => go(d)} className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-midnight ${pos}`}><Icon className="h-5 w-5" /></button>
        ))}
      </div>
      {items.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {items.map((src, n) => (
            <button key={src + n} type="button" onClick={() => setI(n)} aria-label={`Show item ${n + 1}`} className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-midnight ${n === index ? 'border-orange' : 'border-transparent'}`}>
              {isVideo(src)
                ? <>{poster(src) && <Img src={poster(src)!} alt="" className="h-full w-full opacity-70" />}<Play className="absolute inset-0 m-auto h-5 w-5 text-white" /></>
                : <Img src={src} alt="" className="h-full w-full" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
