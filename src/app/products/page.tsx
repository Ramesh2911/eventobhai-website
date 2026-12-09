import type { Metadata } from 'next';
import Link from 'next/link';
import { apiGet } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import {
  SearchIcon,
  XIcon,
  BasketIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  SparklesIcon,
  StarIcon,
  CalendarIcon,
} from '@/components/icons';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Shop All Fresh Products — Vegetables, Fruits, Flowers & Grocery',
  description:
    'Order fresh vegetables, fruits, flowers, grocery and dairy online. Bulk orders for events with 20% advance payment.',
  alternates: { canonical: '/products' },
};

const SORTS = [
  { key: 'default', label: 'Featured' },
  { key: 'price_asc', label: 'Price: Low → High' },
  { key: 'price_desc', label: 'Price: High → Low' },
  { key: 'rating', label: 'Top Rated' },
  { key: 'newest', label: 'Newest' },
];

interface Props {
  searchParams: Promise<{ page?: string; category?: string; search?: string; sort?: string }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const page = sp.page || '1';
  const qs = new URLSearchParams();
  if (sp.category) qs.set('category', sp.category);
  if (sp.search) qs.set('search', sp.search);
  if (sp.sort && sp.sort !== 'default') qs.set('sort', sp.sort);
  qs.set('page', page);
  qs.set('limit', '24');

  const [data, categories] = await Promise.all([
    apiGet<any>(`/catalog/products?${qs.toString()}`),
    apiGet<any[]>('/catalog/categories'),
  ]);

  const items = data?.items || [];
  const pages = data?.pages || 1;
  const total = data?.total || 0;
  const activeCat = (categories || []).find((c: any) => c.slug === sp.category);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    numberOfItems: total,
    itemListElement: items.map((p: any, i: number) => ({
      '@type': 'ListItem',
      position: (Number(page) - 1) * 24 + i + 1,
      item: {
        '@type': 'Product',
        name: p.name,
        url: `/products/${p.slug}`,
        offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR' },
      },
    })),
  };

  const buildHref = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(qs.toString());
    Object.entries(patch).forEach(([k, v]) => {
      if (v === undefined || v === '' || v === 'default') next.delete(k);
      else next.set(k, v);
    });
    if (patch.page === undefined) next.delete('page');
    const s = next.toString();
    return s ? `/products?${s}` : '/products';
  };

  const hasFilters = !!(sp.search || sp.category || (sp.sort && sp.sort !== 'default'));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-primary-dark text-white">
        <div className="glow-blob -left-20 -top-24 h-72 w-72 bg-accent/70" />
        <div className="glow-blob right-16 top-1/3 h-72 w-72 bg-primary-light/80" style={{ animationDelay: '3s' }} />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }}
          aria-hidden
        />

        <div className="container-eb relative py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="enter-up mb-5 text-xs font-semibold text-green-200/70" style={{ '--enter-delay': '0ms' } as React.CSSProperties}>
            <Link href="/" className="transition hover:text-accent-light">
              Home
            </Link>{' '}
            / <span className="text-white">Products</span>
          </nav>

          <span
            className="enter-up badge inline-flex items-center gap-1.5 !bg-white/15 !px-4 !py-1.5 !text-accent-light"
            style={{ '--enter-delay': '80ms' } as React.CSSProperties}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
            </span>
            {total} fresh items in stock
          </span>

          <h1
            className="enter-up mt-5 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl"
            style={{ '--enter-delay': '200ms' } as React.CSSProperties}
          >
            All <span className="text-gradient">Products</span>
          </h1>
          <p
            className="enter-up mt-4 max-w-xl text-lg leading-8 text-green-100/90"
            style={{ '--enter-delay': '340ms' } as React.CSSProperties}
          >
            Hand-picked fresh produce — filter by aisle, sort by price or rating, and fill your
            basket in minutes.
          </p>

          {/* quick category chips */}
          <div className="enter-up mt-8 flex flex-wrap gap-2.5" style={{ '--enter-delay': '480ms' } as React.CSSProperties}>
            <Link
              href={buildHref({ category: undefined })}
              className={`rounded-full px-4 py-2 text-xs font-black transition ${
                !sp.category ? 'bg-accent text-white shadow-lg shadow-orange-500/30' : 'glass text-white hover:bg-white/25'
              }`}
            >
              All
            </Link>
            {(categories || []).map((c: any) => (
              <Link
                key={c.id}
                href={buildHref({ category: c.slug })}
                className={`rounded-full px-4 py-2 text-xs font-black transition ${
                  sp.category === c.slug
                    ? 'bg-accent text-white shadow-lg shadow-orange-500/30'
                    : 'glass text-white hover:bg-white/25'
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden>
          <svg viewBox="0 0 1440 70" fill="none" className="h-12 w-full sm:h-16">
            <path d="M0 70V28c180-28 360-28 540 0s360 28 540 0 270-28 360-14v56H0z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* ===== FILTER BAR ===== */}
      <section className="container-eb -mt-3 pt-8">
        <Reveal>
          <form
            action="/products"
            method="get"
            className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 shadow-[0_10px_30px_-12px_rgba(13,61,20,0.15)] sm:flex-row sm:flex-wrap sm:items-center"
          >
            {/* category filter lives in the select below; chips are just links */}

            <div className="relative flex-1 sm:min-w-52">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                name="search"
                defaultValue={sp.search || ''}
                placeholder="Search tomatoes, marigold, milk…"
                className="h-12 w-full rounded-xl border-2 border-line bg-bg pl-11 pr-4 text-sm font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>

            <select
              name="category"
              defaultValue={sp.category || ''}
              className="h-12 rounded-xl border-2 border-line bg-bg px-4 text-sm font-semibold outline-none transition focus:border-primary"
            >
              <option value="">All categories</option>
              {(categories || []).map((c: any) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              name="sort"
              defaultValue={sp.sort || 'default'}
              className="h-12 rounded-xl border-2 border-line bg-bg px-4 text-sm font-semibold outline-none transition focus:border-primary"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>

            <button type="submit" className="btn-accent inline-flex h-12 items-center gap-2 !px-7">
              Search <ArrowRightIcon className="h-4 w-4 arrow-slide" />
            </button>

            {hasFilters ? (
              <Link
                href="/products"
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-line px-4 text-sm font-black text-muted transition hover:border-primary hover:text-primary"
              >
                <XIcon className="h-4 w-4" /> Clear
              </Link>
            ) : null}
          </form>
        </Reveal>

        {/* result meta */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold text-muted">
            Showing{' '}
            <strong className="text-ink">
              {items.length}
            </strong>{' '}
            of <strong className="text-ink">{total}</strong> products
            {activeCat ? (
              <>
                {' '}
                in{' '}
                <Link href={`/categories/${activeCat.slug}`} className="text-accent hover:underline">
                  {activeCat.name}
                </Link>
              </>
            ) : null}
            {sp.search ? (
              <>
                {' '}
                for <strong className="text-ink">&ldquo;{sp.search}&rdquo;</strong>
              </>
            ) : null}
          </p>
          {pages > 1 ? (
            <span className="text-xs font-black uppercase tracking-wider text-muted">
              Page {page} / {pages}
            </span>
          ) : null}
        </div>
      </section>

      {/* ===== PRODUCT GRID ===== */}
      <section className="container-eb py-8">
        {items.length ? (
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {items.map((p: any, i: number) => (
              <Reveal key={p.id} delay={(i % 4) * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="mx-auto max-w-md rounded-3xl border border-line bg-surface px-8 py-16 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-chip text-primary">
                <BasketIcon className="h-9 w-9" />
              </div>
              <h2 className="text-xl font-black text-ink">No products found</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Nothing matched these filters. Try a different search, or browse all fresh aisles.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/products" className="btn-primary">
                  Clear & Show All
                </Link>
                <Link href="/categories" className="btn-outline">
                  Browse Categories
                </Link>
              </div>
            </div>
          </Reveal>
        )}

        {/* ===== PAGINATION ===== */}
        {pages > 1 ? (
          <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
            {Number(page) > 1 ? (
              <Link
                href={buildHref({ page: String(Number(page) - 1) })}
                className="flex h-11 items-center gap-1.5 rounded-xl border-2 border-line bg-surface px-4 text-sm font-black text-muted transition hover:border-primary hover:text-primary"
              >
                <ArrowLeftIcon className="h-4 w-4" /> Prev
              </Link>
            ) : null}

            {Array.from({ length: pages }, (_, i) => i + 1)
              .filter((n) => {
                const p = Number(page);
                return n === 1 || n === pages || Math.abs(n - p) <= 2;
              })
              .map((n, idx, arr) => {
                const prev = arr[idx - 1];
                const gap = prev && n - prev > 1;
                return (
                  <span key={n} className="flex items-center gap-2">
                    {gap ? <span className="text-muted">…</span> : null}
                    <Link
                      href={buildHref({ page: String(n) })}
                      aria-current={String(n) === page ? 'page' : undefined}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-black transition ${
                        String(n) === page
                          ? 'bg-primary text-white shadow-lg shadow-green-700/30'
                          : 'border-2 border-line bg-surface text-muted hover:-translate-y-0.5 hover:border-primary hover:text-primary'
                      }`}
                    >
                      {n}
                    </Link>
                  </span>
                );
              })}

            {Number(page) < pages ? (
              <Link
                href={buildHref({ page: String(Number(page) + 1) })}
                className="flex h-11 items-center gap-1.5 rounded-xl border-2 border-line bg-surface px-4 text-sm font-black text-muted transition hover:border-primary hover:text-primary"
              >
                Next <ArrowRightIcon className="h-4 w-4" />
              </Link>
            ) : null}
          </nav>
        ) : null}
      </section>

      {/* ===== CTA ===== */}
      <section className="container-eb pb-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-accent via-orange-500 to-orange-600 px-8 py-12 text-center text-white shadow-[0_20px_50px_-15px_rgba(245,124,0,0.5)]">
            <div
              className="pointer-events-none absolute -inset-x-20 -top-24 h-40 -skew-x-12 bg-white/20 opacity-0 transition-all duration-700 hover:left-full hover:opacity-100"
              aria-hidden
            />
            <div className="relative">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase tracking-wider">
                <CalendarIcon className="h-3.5 w-3.5" />
                Bulk for events
              </div>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                Planning a big function?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-orange-50">
                Order in bulk with a dedicated vendor, WhatsApp invoice PDF and live tracking — just
                20% advance.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact-us"
                  className="group/btn inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-black text-accent shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  Request Bulk Quote <span className="arrow-slide text-lg">→</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
