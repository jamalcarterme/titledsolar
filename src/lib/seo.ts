import type { Metadata } from 'next';

export const SITE_URL = 'https://www.titledsolar.com.ng';
const image = '/videos/hero-poster.jpg';

/** Title, description, canonical URL and social share tags for one public page. */
export function pageMeta(path: string, title: string, description: string, absolute = false): Metadata {
  const full = absolute ? title : `${title} | Titled Solar`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_NG', siteName: 'Titled Solar', url: path, title: full, description, images: [image] },
    twitter: { card: 'summary_large_image', title: full, description, images: [image] },
  };
}
