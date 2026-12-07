import type { Metadata } from 'next';
import { seoServices } from '@/lib/catalogue';
import { pageMeta } from '@/lib/seo';
import { ServicesView } from '@/components/views/ServicesView';
export const metadata: Metadata = pageMeta('/services', 'Solar and Inverter Installation in Nigeria', 'Solar power, inverter, lithium battery, solar panel and electrical installation and maintenance in Nigeria.');
export default async function Page() { return <ServicesView initial={await seoServices()} />; }
