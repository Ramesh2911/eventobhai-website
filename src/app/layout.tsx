import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE, absoluteUrl } from '@/lib/site';
import { apiGet } from '@/lib/api';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline} | Fresh Veg, Fruits & Flowers`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'fresh vegetables delivery',
    'fruits delivery',
    'flowers for events',
    'bulk grocery order',
    'wedding vegetables',
    'EventoBhai',
  ],
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: absoluteUrl(),
    images: [{ url: absoluteUrl('/eventoBhai.jpeg'), width: 800, height: 800, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.name,
    description: SITE.description,
    images: [absoluteUrl('/eventoBhai.jpeg')],
  },
  icons: {
    icon: [
      { url: '/eventoBhai.jpeg', type: 'image/jpeg' },
    ],
    apple: [{ url: '/eventoBhai.jpeg' }],
  },
  alternates: { canonical: absoluteUrl() },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const menus = await apiGet<{ header: any[]; footer: any[] }>('/website/menus', 300);

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl('/eventoBhai.jpeg'),
    slogan: SITE.tagline,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phone,
      email: SITE.email,
      contactType: 'customer service',
    },
  };

  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer menus={menus} />
      </body>
    </html>
  );
}
