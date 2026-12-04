'use client';
import { Calendar, MapPin } from 'lucide-react';
import { formatDate } from '@/lib/format';
import type { Project } from '@/types';
import { Modal } from './ui';
import { Gallery } from './ui/Gallery';

export function ProjectModal({ project, onClose }: { project: Project | null; onClose(): void }) {
  return (
    <Modal open={!!project} onClose={onClose} title={project?.title ?? ''} wide>
      {project && (
        <>
          <Gallery key={project.id} items={[...project.images, ...project.videos]} alt={project.title} />
          <p className="mt-4 text-sm">{project.description}</p>
          <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
            <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /><dt className="sr-only">Location</dt><dd>{project.location || 'Location not yet listed'}</dd></div>
            <div className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /><dt className="sr-only">Completed</dt><dd>{formatDate(project.completedOn) || 'Completion date not yet listed'}</dd></div>
          </dl>
        </>
      )}
    </Modal>
  );
}
