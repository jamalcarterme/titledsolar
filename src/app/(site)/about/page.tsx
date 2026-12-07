import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { AboutView } from '@/components/views/AboutView';
export const metadata: Metadata = pageMeta('/about', 'Solar Company in Nigeria - About Us', 'Titled Solar and Electrical Services Limited supplies and installs solar, inverter, battery and electrical systems for customers across Nigeria.');
export default function Page() { return <AboutView />; }
