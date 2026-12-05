'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useQuery } from '@/hooks/useQuery';
import { api } from '@/services';
import type { Project } from '@/types';
import { ProjectTile } from '../cards';
import { PageHero } from '../layout/PageHero';
import { ProjectModal } from '../ProjectModal';
import { ContactCta } from '../sections';
import { Empty, Spinner } from '../ui';

export function ProjectsView({ initial }: { initial?: Project[] }) {
  const { data, loading } = useQuery(() => api.projects.list(), initial);
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState<Project | null>(null);
  const categories = ['All', ...Array.from(new Set(data?.map((p) => p.category)))];
  const shown = data?.filter((p) => filter === 'All' || p.category === filter) ?? [];

  return (
    <>
      <PageHero eyebrow="Projects" title="Installation work, up close" text="Open a project to see its photos and videos." />
      <div className="wrap py-10">
        <div role="group" aria-label="Filter by category" className="mb-8 flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`${filter === c ? 'btn-navy' : 'btn-outline'} shrink-0 !rounded-full`}>{c}</button>)}
        </div>
        {loading ? <Spinner /> : shown.length === 0 ? <Empty title="No projects yet" /> : (
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {shown.map((p) => (
                <motion.div layout key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ProjectTile project={p} onOpen={() => setOpen(p)} className="aspect-[4/5]" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
      <ContactCta />
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </>
  );
}
