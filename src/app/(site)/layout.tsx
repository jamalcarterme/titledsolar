import type { ReactNode } from 'react';
import { SITE_URL } from '@/lib/seo';
import { branding, content } from '@/mocks/data';
import Preloader from '@/components/motion/Preloader';
import ScrollHint from '@/components/motion/ScrollHint';
import { FloatingButtons, Footer, Header } from '@/components/layout/Chrome';

// Business details for search engines.
const business = {
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  name: branding.companyName,
  alternateName: branding.shortName,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.png`,
  image: `${SITE_URL}/videos/hero-poster.jpg`,
  description: content.seoDescription,
  telephone: '+2348027508423',
  address: { '@type': 'PostalAddress', streetAddress: '#31 Ede Street, Ogbunabali', addressLocality: 'Port Harcourt', addressRegion: 'Rivers State', addressCountry: 'NG' },
  areaServed: { '@type': 'Country', name: 'Nigeria' },
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} /><Preloader /><Header /><main>{children}</main><Footer /><FloatingButtons /><ScrollHint /></>);
}
