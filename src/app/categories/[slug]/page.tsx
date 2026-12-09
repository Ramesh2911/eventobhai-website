import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet } from '@/lib/api';
import ProductCard from '@/components/ProductCard';

export const revalidate = 120;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = await apiGet<any>(`/catalog/categories/${slug}`);
  if (!cat) return { title: 'Category not found' };
  return {
    title: cat.seo_title || `${cat.name} — Fresh Online`,
    description: cat.seo_description || `Buy fresh ${cat.name.toLowerCase()} online at best prices. Fast delivery for events & daily needs.`,
    alternates: { canonical: `/categories/${slug}` },
    openGraph: { title: cat.name, description: cat.seo_description || undefined },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = await apiGet<any>(`/catalog/categories/${slug}`);
  if (!cat) notFound();
  const products = await apiGet<any>(`/catalog/products?category=${slug}&limit=48`);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: cat.name,
    description: cat.seo_description || undefined,
    hasPart: (products?.items || []).map((p: any) => ({
      '@type': 'Product',
      name: p.name,
      offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR' },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container-eb py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-muted">
          <Link href="/" className="hover:text-primary">Home</Link> /{' '}
          <Link href="/categories" className="hover:text-primary">Categories</Link> /{' '}
          <span className="text-ink">{cat.name}</span>
        </nav>

        <div className="rounded-3xl bg-chip p-8 sm:p-10">
          <h1 className="text-3xl font-black text-primary sm:text-4xl">{cat.name}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            {cat.seo_description || `Fresh ${cat.name.toLowerCase()} at best prices. Order online with fast delivery.`}
          </p>
        </div>

        {cat.children?.length ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {cat.children.map((ch: any) => (
              <Link key={ch.id} href={`/categories/${ch.slug}`} className="badge hover:bg-primary hover:text-white">
                {ch.name}
              </Link>
            ))}
          </div>
        ) : null}

        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {(products?.items || []).map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {!products?.items?.length ? (
          <div className="py-20 text-center text-muted">No products in this category yet.</div>
        ) : null}
      </div>
    </>
  );
}
