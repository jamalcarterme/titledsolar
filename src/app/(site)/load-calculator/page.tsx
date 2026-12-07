import type { Metadata } from 'next';
import { LoadCalculator } from '@/components/views/LoadCalculator';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/load-calculator', 'Inverter Load Calculator: What Size Inverter Do I Need?', 'Add your appliances, including air conditioners, and get an estimated inverter size, battery capacity and solar panels for your home or office in Nigeria.');
export default function Page() { return <LoadCalculator />; }
