import type { Metadata } from 'next';
import Link from 'next/link';
import { apiGet } from '@/lib/api';
import Reveal from '@/components/Reveal';
import { LeafIcon, ZapIcon, CreditCardIcon, ArrowRightIcon, BasketIcon, CartIcon } from '@/components/icons';

export const revalidate = 120;

export const metadata: Metadata = {
  title: 'All Categories — Fresh Vegetables, Fruits, Flowers & Grocery',
  description:
    'Browse EventoBhai categories: fresh vegetables, fruits, flowers, grocery, dairy & bakery. Order fresh for events and daily needs.',
  alternates: { canonical: '/categories' },
};

const CAT_EMOJI: Record<string, string> = {
  vegetables: '🥦',
  fruits: '🍎',
  flowers: '🌸',
  grocery: '🧺',
  'dairy-bakery': '🥛',
};

const CAT_GRADIENT: Record<string, string> = {
  vegetables: 'from-emerald-500/20 to-lime-400/30',
  fruits: 'from-red-400/20 to-orange-400/30',
  flowers: 'from-pink-400/20 to-fuchsia-400/30',
  grocery: 'from-amber-400/20 to-yellow-300/30',
  'dairy-bakery': 'from-sky-400/20 to-blue-400/30',
};

const PERKS = [
  { Icon: LeafIcon, t: 'Sourced Daily', d: 'Never sitting in storage', color: 'text-emerald-300' },
  { Icon: ZapIcon, t: '2–4h Delivery', d: 'Door · Porter · Pickup', color: 'text-amber-300' },
  { Icon: CreditCardIcon, t: '20% Advance', d: 'Rest on delivery', color: 'text-sky-300' },
];

export default async function CategoriesPage() {
  const categories = await apiGet<any[]>('/catalog/categories');

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Product Categories',
    itemListElement: (categories || []).map((c: any, i: number) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      url: `/categories/${c.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-primary-dark text-white">
        <div className="glow-blob -left-20 -top-24 h-72 w-72 bg-accent/70" />
        <div className="glow-blob right-12 top-1/3 h-72 w-72 bg-primary-light/80" style={{ animationDelay: '3s' }} />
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
            / <span className="text-white">Categories</span>
          </nav>

          <span
            className="enter-up badge inline-flex items-center gap-1.5 !bg-white/15 !px-4 !py-1.5 !text-accent-light"
            style={{ '--enter-delay': '80ms' } as React.CSSProperties}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
            </span>
            Fresh aisles, one tap away
          </span>

          <h1
            className="enter-up mt-5 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl"
            style={{ '--enter-delay': '200ms' } as React.CSSProperties}
          >
            Shop by <span className="text-gradient">Category</span>
          </h1>
          <p
            className="enter-up mt-4 max-w-xl text-lg leading-8 text-green-100/90"
            style={{ '--enter-delay': '340ms' } as React.CSSProperties}
          >
            Vegetables, fruits, flowers, grocery and dairy — every aisle stocked fresh for your
            events and daily kitchen.
          </p>

          {/* perk pills */}
          <div className="enter-up mt-8 flex flex-wrap gap-3" style={{ '--enter-delay': '480ms' } as React.CSSProperties}>
            {PERKS.map((p) => (
              <span
                key={p.t}
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-white transition hover:bg-white/25"
              >
                <p.Icon className={`h-5 w-5 ${p.color}`} />
                {p.t}
                <span className="text-xs font-medium text-green-100/70">· {p.d}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden>
          <svg viewBox="0 0 1440 70" fill="none" className="h-12 w-full sm:h-16">
            <path d="M0 70V28c180-28 360-28 540 0s360 28 540 0 270-28 360-14v56H0z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* ===== CATEGORY GRID ===== */}
      <section className="container-eb py-14">
        <Reveal className="heading-underline is-visible mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              All <span className="text-gradient">Aisles</span>
            </h2>
            <p className="mt-2 text-sm font-medium text-muted">
              {categories?.length || 0} categories · pick one and start filling your basket
            </p>
          </div>
          <Link
            href="/products"
            className="group shrink-0 rounded-xl border-2 border-primary/20 px-4 py-2.5 text-sm font-black text-primary transition hover:border-primary hover:bg-chip"
          >
            All Products <ArrowRightIcon className="arrow-slide inline-block h-4 w-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {(categories || []).map((c: any, i: number) => {
            const emoji = CAT_EMOJI[c.slug] || '🛒';
            const grad = CAT_GRADIENT[c.slug] || 'from-chip to-accent/20';
            const Icon = emoji === '🛒' ? CartIcon : null;
            return (
              <Reveal key={c.id} delay={(i % 4) * 100}>
                <Link
                  href={`/categories/${c.slug}`}
                  className="card lift-hover group relative flex h-full flex-col items-center overflow-hidden text-center !p-7"
                >
                  {/* corner blob */}
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${grad} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                    aria-hidden
                  />

                  <div className="relative mb-5 flex h-24 w-24 items-center justify-center">
                    <div
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${grad} transition duration-500 group-hover:scale-110`}
                    />
                    {Icon ? (
                      <Icon className="cat-emoji relative h-11 w-11 text-primary drop-shadow-sm" />
                    ) : (
                      <span className="cat-emoji relative text-5xl drop-shadow-sm">{emoji}</span>
                    )}
                  </div>

                  <h2 className="relative text-base font-black text-ink transition group-hover:text-primary">
                    {c.name}
                  </h2>
                  <p className="relative mt-1.5 text-xs font-bold text-muted">
                    {c.product_count} products
                  </p>

                  <span className="relative mt-4 inline-flex items-center gap-1 rounded-full border-2 border-primary/15 bg-chip px-4 py-2 text-xs font-black text-primary transition duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    Explore <ArrowRightIcon className="arrow-slide h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {!categories?.length ? (
          <div className="py-24 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-chip text-primary">
              <BasketIcon className="h-9 w-9" />
            </div>
            <p className="font-black text-ink">No categories yet</p>
            <p className="mt-1 text-sm text-muted">Check back soon — fresh aisles are loading.</p>
          </div>
        ) : null}
      </section>

      {/* ===== CTA ===== */}
      <section className="container-eb pb-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-primary via-primary-dark to-emerald-950 px-8 py-12 text-center text-white shadow-[0_20px_50px_-15px_rgba(13,61,20,0.5)]">
            <div className="glow-blob -left-16 top-0 h-48 w-48 bg-accent/40" />
            <div className="glow-blob -right-10 bottom-0 h-48 w-48 bg-primary-light/60" style={{ animationDelay: '4s' }} />
            <div className="relative">
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                Can&apos;t decide? Start with the fresh picks
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-green-100/85">
                Our featured products are hand-selected daily — the fastest way to fill a basket.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link href="/products" className="btn-accent inline-flex items-center gap-2 !px-8 !py-3.5 !text-base">
                  Browse Products <ArrowRightIcon className="arrow-slide h-4 w-4" />
                </Link>
                <Link href="/about-us" className="btn-outline !border-white/70 !text-white hover:!bg-white/10">
                  How it Works
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
