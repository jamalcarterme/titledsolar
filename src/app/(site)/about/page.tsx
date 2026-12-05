import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { AboutView } from '@/components/views/AboutView';
export const metadata: Metadata = pageMeta('/about', 'Solar Company in Port Harcourt - About Us', 'Titled Solar and Electrical Services Limited supplies and installs solar, inverter, battery and electrical systems from Port Harcourt, Rivers State.');
export default function Page() { return <AboutView />; }
