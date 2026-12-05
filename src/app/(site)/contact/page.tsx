import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { ContactView } from '@/components/views/ContactView';
export const metadata: Metadata = pageMeta('/contact', 'Contact Titled Solar, Port Harcourt', 'Call or WhatsApp Titled Solar on 08037325181, or visit #31 Ede Street, Ogbunabali, Port Harcourt.');
export default function Page() { return <ContactView />; }
