import type { ReactNode } from 'react';
import { FloatingButtons, Footer, Header } from '@/components/layout/Chrome';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (<><Header /><main>{children}</main><Footer /><FloatingButtons /></>);
}
