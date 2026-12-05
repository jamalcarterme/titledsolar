'use client';
import { ArrowRight, MessageCircle, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useSite } from '@/hooks/useSite';
import { availabilityLabel, formatPrice, waLink } from '@/lib/format';
import type { Product, Project } from '@/types';
import Clip from './motion/Clip';
import { EnquiryForm } from './EnquiryForm';
import { Img, Modal } from './ui';

export function ProductActions({ product, showView = true }: { product: Product; showView?: boolean }) {
  const { branding } = useSite();
  const [quote, setQuote] = useState(false);
  return (
    <div className="grid grid-cols-2 gap-2">
      {showView && <Link href={`/products/${product.slug}`} className="btn-navy btn-sm col-span-2">View Details</Link>}
      <a className="btn-outline btn-sm" target="_blank" rel="noreferrer" href={waLink(branding.whatsapp, `Hello Titled Solar, I am enquiring about: ${product.name}`)}>
        <MessageCircle className="h-4 w-4 text-green-600" /> WhatsApp
      </a>
      <button type="button" className="btn-primary btn-sm" onClick={() => setQuote(true)}>Request Quote</button>
      <Modal open={quote} onClose={() => setQuote(false)} title="Request a quote" wide>
        <EnquiryForm type="quote" subject={`Quote request: ${product.name}`} />
      </Modal>
    </div>
  );
}

export function ProductCard({ product, category }: { product: Product; category?: string }) {
  return (
    <article className="card lift group flex flex-col overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block aspect-[4/3] overflow-hidden bg-mist">
        <Img src={product.images[0]} alt={product.name} className="h-full w-full transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-electric">{category}</p>
        <h3 className="mt-1 font-semibold leading-snug">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm">{product.summary}</p>
        <div className="mb-4 mt-auto flex flex-wrap items-baseline justify-between gap-1 pt-3">
          <strong className="font-head text-navy">{formatPrice(product.price)}</strong>
          <span className={`text-xs ${product.availability === 'out_of_stock' ? 'text-red-600' : 'text-slate-500'}`}>{availabilityLabel[product.availability]}</span>
        </div>
        <ProductActions product={product} />
      </div>
    </article>
  );
}

export function ProjectTile({ project, onOpen, className = '', playVideo }: { project: Project; onOpen(): void; className?: string; playVideo?: boolean }) {
  return (
    <button type="button" onClick={onOpen} className={`lift group relative block w-full overflow-hidden rounded-xl bg-midnight text-left ${className}`}>
      {playVideo && project.videos[0]
        ? <Clip src={project.videos[0]} poster={project.images[0]} className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />
        : <Img src={project.images[0]} alt={project.title} className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />}
      <span className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-4 text-white">
        <span className="text-xs font-semibold text-sun">{project.category}</span>
        <span className="mt-1 flex items-center justify-between gap-2 font-head font-semibold">
          {project.title}
          {project.videos.length ? <PlayCircle className="h-5 w-5 shrink-0" aria-label="Has video" /> : <ArrowRight className="h-5 w-5 shrink-0" />}
        </span>
      </span>
    </button>
  );
}
