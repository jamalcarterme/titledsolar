import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import type { ReactNode } from 'react';
import { Toaster } from '@/components/ui';
import { content } from '@/mocks/data';
import './globals.css';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: { default: content.seoTitle, template: '%s | Titled Solar' },
  description: content.seoDescription,
  icons: { icon: '/brand/favicon.png' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body>{children}<Toaster /></body>
    </html>
  );
}
