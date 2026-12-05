import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { pageMeta } from '@/lib/seo';
import { content } from '@/mocks/data';

export const metadata: Metadata = pageMeta('/', content.seoTitle, content.seoDescription, true);
export default function Page() { return <HomeView />; }
