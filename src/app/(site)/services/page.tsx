import type { Metadata } from 'next';
import { ServicesView } from '@/components/views/ServicesView';
export const metadata: Metadata = { title: 'Services' };
export default function Page() { return <ServicesView />; }
