import type { Metadata } from 'next';
import { seoProjects } from '@/lib/catalogue';
import { pageMeta } from '@/lib/seo';
import { ProjectsView } from '@/components/views/ProjectsView';
export const metadata: Metadata = pageMeta('/projects', 'Our Solar Installation Projects', 'Photos and videos of solar carport, panel mounting, inverter, battery and electrical work by Titled Solar.');
export default async function Page() { return <ProjectsView initial={await seoProjects()} />; }
