import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { ContactView } from '@/components/views/ContactView';
export const metadata: Metadata = pageMeta('/contact', 'Contact Titled Solar', 'Call Titled Solar on 08027508423 or message 08037325181 on WhatsApp for solar, inverter and electrical services anywhere in Nigeria.');
export default function Page() { return <ContactView />; }
