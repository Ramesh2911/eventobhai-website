import Link from 'next/link';
import { apiGet } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { SITE } from '@/lib/site';
import {
  LeafIcon,
  ZapIcon,
  CreditCardIcon,
  RefreshIcon,
  FileTextIcon,
  PartyIcon,
  StoreIcon,
  StarIcon,
  CartIcon,
  ArrowRightIcon,
  CalendarIcon,
  BasketIcon,
} from '@/components/icons';

export const revalidate = 60;

const CAT_EMOJI: Record<string, string> = {
  vegetables: '🥦',
  fruits: '🍎',
  flowers: '🌸',
  grocery: '🧺',
  'dairy-bakery': '🥛',
};

const MARQUEE = [
  { Icon: LeafIcon, label: 'Farm Fresh Daily' },
  { Icon: ZapIcon, label: '2–4h Delivery' },
  { Icon: CreditCardIcon, label: 'Only 20% Advance' },
  { Icon: RefreshIcon, label: 'Easy Replacements' },
  { Icon: FileTextIcon, label: 'WhatsApp Invoice PDF' },
  { Icon: PartyIcon, label: 'Bulk Orders for Events' },
  { Icon: StoreIcon, label: 'Verified Vendors' },
  { Icon: StarIcon, label: '4.8+ Rated Produce' },
];

const HERO_TILES = [
  { emoji: '🥦', label: 'Fresh Veggies', sub: 'Farm → Door', delay: '0s', pos: 'top-0 left-0' },
  { emoji: '🍎', label: 'Juicy Fruits', sub: 'Hand picked', delay: '0.9s', pos: 'top-4 right-0' },
  { emoji: '🌸', label: 'Event Flowers', sub: 'Wedding ready', delay: '1.8s', pos: 'bottom-8 left-4' },
  { emoji: '🧺', label: 'Daily Grocery', sub: 'Full basket', delay: '2.6s', pos: 'bottom-0 right-6' },
];

export default async function HomePage() {
  const [categories, featured, products] = await Promise.all([
    apiGet<any[]>('/catalog/categories', 120),
    apiGet<any[]>('/catalog/featured', 60),
    apiGet<any>('/catalog/products?limit=8&sort=rating', 60),
  ]);

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Featured Products',
    itemListElement: (featured || []).map((p: any, i: number) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: p.name,
        url: `${SITE.url}/products/${p.slug}`,
        offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR' },
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-primary-dark text-white">
        {/* glow blobs */}
        <div className="glow-blob -left-20 -top-24 h-72 w-72 bg-accent/70" />
        <div className="glow-blob right-10 top-1/3 h-80 w-80 bg-primary-light/80" style={{ animationDelay: '3s' }} />
        <div className="glow-blob bottom-0 left-1/3 h-64 w-64 bg-emerald-400/50" style={{ animationDelay: '6s' }} />
        {/* subtle grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden
        />

        <div className="container-eb relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span
              className="enter-up badge inline-flex items-center gap-1.5 !bg-white/15 !px-4 !py-1.5 !text-accent-light"
              style={{ '--enter-delay': '100ms' } as React.CSSProperties}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
              </span>
              Fresh • Fast • For Events
            </span>

            <h1
              className="enter-up mt-5 text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl"
              style={{ '--enter-delay': '220ms' } as React.CSSProperties}
            >
              Fresh Vegetables, Fruits & Flowers{' '}
              <span className="text-gradient">for your Events</span>
            </h1>

            <p
              className="enter-up mt-5 max-w-lg text-lg leading-8 text-green-100/90"
              style={{ '--enter-delay': '360ms' } as React.CSSProperties}
            >
              {SITE.tagline} — bulk orders for weddings, birthdays & functions. Pay just{' '}
              <strong className="text-accent-light">20% advance</strong> online, rest on delivery.
            </p>

            <div
              className="enter-up mt-8 flex flex-wrap gap-4"
              style={{ '--enter-delay': '480ms' } as React.CSSProperties}
            >
              <Link href="/products" className="btn-accent inline-flex items-center gap-2 !px-8 !py-3.5 !text-base pulse-soft">
                <CartIcon className="h-5 w-5" />
                Shop Now
              </Link>
              <Link
                href="/categories"
                className="btn-outline inline-flex items-center gap-2 !border-white/70 !text-white hover:!bg-white/10"
              >
                Browse Categories <ArrowRightIcon className="arrow-slide h-4 w-4" />
              </Link>
            </div>

            <div
              className="enter-up mt-12 grid max-w-lg grid-cols-3 gap-4"
              style={{ '--enter-delay': '620ms' } as React.CSSProperties}
            >
              {[
                { v: '20%', l: 'Advance only' },
                { v: '2-4h', l: 'Delivery' },
                { v: '100%', l: 'Freshness' },
              ].map((s) => (
                <div
                  key={s.l}
                  className="glass rounded-2xl px-3 py-4 text-center transition hover:-translate-y-1 hover:bg-white/20"
                >
                  <div className="text-2xl font-black text-accent-light sm:text-3xl">{s.v}</div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-green-100/80">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* floating tiles */}
          <div className="relative mx-auto hidden h-[420px] w-full max-w-md md:block">
            <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm" />
            {HERO_TILES.map((t) => (
              <div
                key={t.label}
                className={`float-slow glass absolute ${t.pos} w-44 rounded-3xl p-5 text-center shadow-2xl transition hover:scale-105 hover:bg-white/25`}
                style={{ '--float-delay': t.delay } as React.CSSProperties}
              >
                <div className="mb-2 text-5xl drop-shadow-lg">{t.emoji}</div>
                <div className="text-sm font-black text-white">{t.label}</div>
                <div className="mt-0.5 text-xs text-green-100/80">{t.sub}</div>
              </div>
            ))}
            {/* center accent dot */}
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-2xl" />
          </div>
        </div>

        {/* wave divider */}
        <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden>
          <svg viewBox="0 0 1440 70" fill="none" className="h-12 w-full sm:h-16">
            <path
              d="M0 70V28c180-28 360-28 540 0s360 28 540 0 270-28 360-14v56H0z"
              fill="var(--color-bg)"
            />
          </svg>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="marquee-wrap overflow-hidden border-y border-line bg-surface py-3.5">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-2 px-8 text-sm font-bold uppercase tracking-wide text-primary/85"
            >
              <m.Icon className="h-4 w-4 text-accent" />
              {m.label}
            </span>
          ))}
        </div>
      </div>

      {/* ============ CATEGORIES ============ */}
      <section className="container-eb py-16">
        <Reveal className="heading-underline is-visible mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Shop by <span className="text-gradient">Category</span>
            </h2>
            <p className="mt-2 text-sm font-medium text-muted">Everything fresh, in one place</p>
          </div>
          <Link
            href="/categories"
            className="group shrink-0 rounded-xl border-2 border-primary/20 px-4 py-2.5 text-sm font-black text-primary transition hover:border-primary hover:bg-chip"
          >
            View all <ArrowRightIcon className="arrow-slide inline-block h-4 w-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {(categories || []).map((c: any, i: number) => (
            <Reveal key={c.id} delay={i * 90}>
              <Link
                href={`/categories/${c.slug}`}
                className="card lift-hover group block h-full text-center !p-6"
              >
                <div className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-chip to-accent/20 transition duration-500 group-hover:from-accent/30 group-hover:to-chip" />
                  {CAT_EMOJI[c.slug] ? (
                    <span className="cat-emoji relative text-4xl">{CAT_EMOJI[c.slug]}</span>
                  ) : (
                    <CartIcon className="cat-emoji relative h-9 w-9 text-primary" />
                  )}
                </div>
                <h3 className="text-sm font-black text-ink transition group-hover:text-primary">
                  {c.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-muted">{c.product_count} products</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-accent opacity-0 transition group-hover:opacity-100">
                  Explore <ArrowRightIcon className="arrow-slide h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ BULK BANNER ============ */}
      <section className="container-eb">
        <Reveal>
          <div className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-accent via-orange-500 to-orange-600 p-8 text-white shadow-[0_20px_50px_-15px_rgba(245,124,0,0.5)] sm:p-12">
            {/* shine sweep */}
            <div
              className="pointer-events-none absolute -inset-x-20 -top-24 h-40 -skew-x-12 bg-white/20 opacity-0 transition-all duration-700 group-hover:left-full group-hover:opacity-100"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-white/10"
              aria-hidden
            />
            <div className="relative flex flex-col items-center justify-between gap-8 sm:flex-row">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase tracking-wider">
                  <CalendarIcon className="h-3.5 w-3.5" />
                  Wedding & Events
                </div>
                <h2 className="text-3xl font-black leading-tight sm:text-4xl">
                  Planning a Wedding or Event?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-orange-50 sm:text-base">
                  Place bulk orders for vegetables, fruits & flowers. Dedicated vendor support,
                  WhatsApp invoice PDF and live order tracking.
                </p>
              </div>
              <Link
                href="/products"
                className="group/btn inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-black text-accent shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
              >
                Start Bulk Order
                <ArrowRightIcon className="arrow-slide h-5 w-5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ FEATURED ============ */}
      <section className="container-eb py-16">
        <Reveal className="heading-underline is-visible mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Featured <span className="text-gradient">Products</span>
            </h2>
            <p className="mt-2 text-sm font-medium text-muted">Hand-picked fresh picks</p>
          </div>
          <Link
            href="/products"
            className="group shrink-0 rounded-xl border-2 border-primary/20 px-4 py-2.5 text-sm font-black text-primary transition hover:border-primary hover:bg-chip"
          >
            View all <ArrowRightIcon className="arrow-slide inline-block h-4 w-4" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {(featured || []).map((p: any, i: number) => (
            <Reveal key={p.id} delay={(i % 4) * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ TOP RATED ============ */}
      {products?.items?.length ? (
        <section className="bg-surface py-16">
          <div className="container-eb">
            <Reveal className="heading-underline is-visible mb-10">
              <h2 className="flex items-center gap-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
                <StarIcon className="h-8 w-8 text-accent" />
                Top <span className="text-gradient">Rated</span>
              </h2>
              <p className="mt-2 text-sm font-medium text-muted">Loved by our customers</p>
            </Reveal>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
              {products.items.map((p: any, i: number) => (
                <Reveal key={p.id} delay={(i % 4) * 100}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ============ WHY US ============ */}
      <section className="py-16">
        <div className="container-eb">
          <Reveal className="heading-underline is-visible mx-auto mb-12 max-w-xl text-center">
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Why <span className="text-gradient">EventoBhai?</span>
            </h2>
            <p className="mt-2 text-sm font-medium text-muted">
              Built for events, trusted for freshness
            </p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: LeafIcon, t: 'Farm Fresh', d: 'Sourced daily from trusted vendors & farms', c: 'text-emerald-600' },
              { Icon: ZapIcon, t: 'Lightning Delivery', d: 'Delivery, Porter or Self-Pickup — your choice', c: 'text-amber-500' },
              { Icon: CreditCardIcon, t: 'Pay 20% Advance', d: 'Pay rest after you receive your order', c: 'text-sky-600' },
              { Icon: RefreshIcon, t: 'Easy Replacements', d: 'Vendor suggests swaps — you approve in-app', c: 'text-orange-500' },
            ].map((f, i) => (
              <Reveal key={f.t} delay={i * 110}>
                <div className="card lift-hover group relative h-full overflow-hidden text-center !p-7">
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-chip opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden
                  />
                  <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-chip to-accent/15 transition duration-500 group-hover:from-accent/25 group-hover:to-chip">
                    <f.Icon className={`h-8 w-8 ${f.c}`} />
                  </div>
                  <h3 className="relative font-black text-ink">{f.t}</h3>
                  <p className="relative mt-2 text-sm leading-6 text-muted">{f.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA STRIP ============ */}
      <section className="container-eb pb-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-primary-dark px-8 py-12 text-center text-white">
            <div className="glow-blob -left-16 top-0 h-48 w-48 bg-accent/40" />
            <div className="glow-blob -right-10 bottom-0 h-48 w-48 bg-primary-light/60" style={{ animationDelay: '4s' }} />
            <div className="relative">
              <h2 className="flex items-center justify-center gap-3 text-3xl font-black tracking-tight sm:text-4xl">
                Ready to fill your basket?
                <BasketIcon className="h-9 w-9 text-accent-light" />
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-green-100/85">
                Fresh produce for your kitchen or your next big event — delivered in hours, not days.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link href="/products" className="btn-accent inline-flex items-center gap-2 !px-8 !py-3.5 !text-base">
                  Start Shopping <ArrowRightIcon className="arrow-slide h-4 w-4" />
                </Link>
                <Link
                  href="/contact-us"
                  className="btn-outline !border-white/70 !text-white hover:!bg-white/10"
                >
                  Talk to Us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
