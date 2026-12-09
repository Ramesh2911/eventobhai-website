import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet } from '@/lib/api';

export const revalidate = 300;

interface Props {
  params: Promise<{ slug: string }>;
}

const FALLBACK = ['about-us', 'contact-us', 'terms', 'privacy-policy', 'faqs', 'shipping-policy', 'cancellation-refund'];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await apiGet<any>(`/website/pages/${slug}`);
  if (!page) return { title: 'Page not found' };
  return {
    title: page.seo_title || page.title,
    description: (page.seo_description || page.excerpt || '').slice(0, 160) || undefined,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: page.title, description: page.excerpt || undefined },
  };
}

export async function generateStaticParams() {
  return FALLBACK.map((slug) => ({ slug }));
}

export default async function CmsPage({ params }: Props) {
  const { slug } = await params;
  const page = await apiGet<any>(`/website/pages/${slug}`);
  if (!page || page.is_published === 0) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.excerpt || undefined,
    url: `/${slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="container-eb max-w-3xl py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-muted">
          <Link href="/" className="hover:text-primary">Home</Link> /{' '}
          <span className="text-ink">{page.title}</span>
        </nav>
        <h1 className="text-3xl font-black text-ink sm:text-4xl">{page.title}</h1>
        {page.published_at ? (
          <p className="mt-2 text-xs font-semibold text-muted">
            Updated {new Date(page.published_at).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        ) : null}
        <hr className="my-8 border-line" />
        {/* Content is trusted admin-entered HTML rendered as markdown-safe text */}
        <div
          className="cms-content leading-8 text-ink [&_a]:font-bold [&_a]:text-primary [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-black [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_li]:ml-6 [&_li]:list-disc [&_p]:my-4 [&_strong]:text-primary [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-line [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:border-line [&_th]:bg-chip [&_th]:px-3 [&_th]:py-2"
          dangerouslySetInnerHTML={{ __html: page.content || '<p>Content coming soon.</p>' }}
        />
      </article>
    </>
  );
}
