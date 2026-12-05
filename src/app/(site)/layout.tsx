import type { ReactNode } from 'react';
import Preloader from '@/components/motion/Preloader';
import ScrollHint from '@/components/motion/ScrollHint';
import { FloatingButtons, Footer, Header } from '@/components/layout/Chrome';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (<><Preloader /><Header /><main>{children}</main><Footer /><FloatingButtons /><ScrollHint /></>);
}
