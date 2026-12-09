import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { SITE, absoluteUrl } from '@/lib/site';
import {
  LeafIcon,
  CheckIcon,
  CreditCardIcon,
  TruckIcon,
  FileTextIcon,
  WhatsAppIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  StarIcon,
  ShieldIcon,
  RefreshIcon,
  ZapIcon,
  BasketIcon,
  PackageIcon,
} from '@/components/icons';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await apiGet<any>(`/catalog/products/${slug}`);
  if (!p) return { title: 'Product not found' };
  const desc = p.seo_description || `${p.name} — fresh & quality assured. Order online for delivery.`;
  return {
    title: p.seo_title || `${p.name} — Buy Online`,
    description: desc.slice(0, 160),
    alternates: { canonical: `/products/${slug}` },
    openGraph: { title: p.name, description: desc, type: 'website' },
    twitter: { card: 'summary_large_image', title: p.name, description: desc },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = await apiGet<any>(`/catalog/products/${slug}`);
  if (!p) notFound();

  const related = await apiGet<any>(
    p.category_slug ? `/catalog/products?category=${p.category_slug}&limit=4` : '/catalog/featured?limit=4'
  );

  const off =
    p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
  const inStock = !!p.is_active;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    image: p.image ? absoluteUrl(p.image) : undefined,
    description: p.seo_description || p.description || p.name,
    sku: String(p.id),
    brand: { '@type': 'Brand', name: SITE.name },
    aggregateRating:
      p.rating_avg && Number(p.rating_avg) > 0
        ? {
            '@type': 'AggregateRating',
            ratingValue: Number(p.rating_avg).toFixed(1),
            reviewCount: p.rating_count || 1,
          }
        : undefined,
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(`/products/${slug}`),
      priceCurrency: 'INR',
      price: p.price,
      availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  const trust = [
    { Icon: ShieldIcon, t: 'Quality checked', d: 'Freshness guaranteed', c: 'text-emerald-600' },
    { Icon: CreditCardIcon, t: '20% advance', d: 'Rest on delivery', c: 'text-sky-600' },
    { Icon: TruckIcon, t: '2–4h delivery', d: 'Door · Porter · Pickup', c: 'text-orange-500' },
    { Icon: RefreshIcon, t: 'Easy swaps', d: 'Approve in-app', c: 'text-primary' },
  ];

  const bullets = [
    { Icon: CheckIcon, t: 'Freshness guaranteed — farm to door', c: 'text-emerald-600' },
    { Icon: CreditCardIcon, t: 'Pay just 20% advance, rest on delivery', c: 'text-sky-600' },
    { Icon: TruckIcon, t: 'Delivery, Porter or Self-Pickup', c: 'text-orange-500' },
    { Icon: FileTextIcon, t: 'WhatsApp invoice PDF after packing', c: 'text-primary' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* soft top strip */}
      <div className="bg-primary-dark text-white">
        <div className="container-eb flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs font-semibold text-green-100/85">
          <span className="inline-flex items-center gap-1.5">
            <ZapIcon className="h-3.5 w-3.5 text-accent-light" />
            Fresh in 2–4 hours · 20% advance only
          </span>
          <Link href="/faqs" className="inline-flex items-center gap-1 transition hover:text-accent-light">
            How it works <ArrowRightIcon className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div className="container-eb pb-8 pt-8">
        {/* breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted">
          <Link href="/" className="transition hover:text-primary">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/products" className="transition hover:text-primary">Products</Link>
          {p.category_slug ? (
            <>
              <span aria-hidden>/</span>
              <Link href={`/categories/${p.category_slug}`} className="transition hover:text-primary">
                {p.category_name}
              </Link>
            </>
          ) : null}
          <span aria-hidden>/</span>
          <span className="text-ink">{p.name}</span>
        </nav>

        {/* ===== MAIN ===== */}
        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          {/* ---------- GALLERY ---------- */}
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <div className="group relative overflow-hidden rounded-[2rem] border border-line bg-chip shadow-[0_24px_60px_-24px_rgba(13,61,20,0.3)]">
                {/* glow behind */}
                <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" aria-hidden />

                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt={p.name}
                    className="relative h-full max-h-[520px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="relative flex h-80 w-full items-center justify-center sm:h-96">
                    <div className="absolute inset-0 bg-gradient-to-br from-chip to-accent/15" />
                    <LeafIcon className="relative h-24 w-24 text-primary/45" />
                  </div>
                )}

                {/* veil */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-dark/35 via-transparent to-transparent opacity-60" aria-hidden />

                {/* badges */}
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  {off > 0 ? (
                    <span className="rounded-xl bg-accent px-3 py-1.5 text-xs font-black text-white shadow-lg shadow-orange-500/40">
                      {off}% OFF
                    </span>
                  ) : null}
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black shadow-md ${
                      inStock ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${inStock ? 'bg-emerald-200' : 'bg-red-200'}`} />
                    {inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                {/* bottom glass strip */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                  <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-black uppercase tracking-wider text-white">
                    <PackageIcon className="h-3.5 w-3.5" />
                    {p.unit} pack
                  </span>
                  {p.category_name ? (
                    <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-black uppercase tracking-wider text-white">
                      <LeafIcon className="h-3.5 w-3.5" />
                      {p.category_name}
                    </span>
                  ) : null}
                </div>
              </div>

              {/* trust row under image */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {trust.map((t) => (
                  <div key={t.t} className="rounded-2xl border border-line bg-surface p-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30">
                    <t.Icon className={`mx-auto h-5 w-5 ${t.c}`} />
                    <p className="mt-1.5 truncate text-[11px] font-black text-ink">{t.t}</p>
                    <p className="truncate text-[10px] font-medium text-muted">{t.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ---------- INFO ---------- */}
          <div>
            <Reveal delay={100}>
              {/* category + rating */}
              <div className="flex flex-wrap items-center gap-3">
                {p.category_name ? (
                  <Link href={`/categories/${p.category_slug}`} className="badge hover:bg-primary hover:text-white transition">
                    {p.category_name}
                  </Link>
                ) : null}
                {p.rating_avg && Number(p.rating_avg) > 0 ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-black text-amber-600 ring-1 ring-amber-200">
                    <StarIcon className="h-3.5 w-3.5" />
                    {Number(p.rating_avg).toFixed(1)}
                    <span className="font-semibold text-amber-500/80">({p.rating_count} reviews)</span>
                  </span>
                ) : null}
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.15] tracking-tight text-ink sm:text-4xl">
                {p.name}
              </h1>

              {/* price card */}
              <div className="mt-6 rounded-3xl border border-line bg-gradient-to-br from-surface via-surface to-chip/60 p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                  <span className="text-4xl font-black tracking-tight text-primary sm:text-5xl">
                    ₹{p.price}
                  </span>
                  <span className="pb-1.5 text-base font-bold text-muted">/ {p.unit}</span>
                  {p.mrp && p.mrp > p.price ? (
                    <span className="pb-1.5 text-lg font-semibold text-muted line-through">₹{p.mrp}</span>
                  ) : null}
                  {off > 0 ? (
                    <span className="mb-1.5 inline-flex items-center rounded-full bg-emerald-600 px-3 py-1 text-xs font-black text-white">
                      You save ₹{(p.mrp - p.price).toLocaleString('en-IN')}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2.5 text-xs font-semibold text-muted">
                  Inclusive of all taxes · Price may vary by city & season
                </p>

                {/* advance calc mini */}
                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-primary-dark px-4 py-3 text-white">
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-accent-light">
                    <CreditCardIcon className="h-4 w-4" />
                    Pay now
                  </span>
                  <span className="text-lg font-black">₹{Math.ceil(p.price * 0.2)}</span>
                  <span className="text-xs font-semibold text-green-200/85">
                    (20% advance) · ₹{Math.max(p.price - Math.ceil(p.price * 0.2), 0)} on delivery
                  </span>
                </div>
              </div>

              {p.description ? (
                <p className="mt-6 text-[15px] leading-8 text-muted">{p.description}</p>
              ) : null}

              {/* bullets */}
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {bullets.map((b) => (
                  <li key={b.t} className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface p-3.5 text-sm font-semibold text-ink shadow-sm">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-chip">
                      <b.Icon className={`h-4 w-4 ${b.c}`} />
                    </span>
                    {b.t}
                  </li>
                ))}
              </ul>

              {/* CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`I want to order: ${p.name} (${SITE.name})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent inline-flex flex-1 items-center justify-center gap-2 !px-8 !py-4 !text-base shadow-lg shadow-orange-500/30 sm:flex-none"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Order on WhatsApp
                </a>
                <Link
                  href="/products"
                  className="btn-outline inline-flex items-center justify-center gap-2 !px-6 !py-4"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                  Continue Shopping
                </Link>
              </div>

              {/* delivery note */}
              <div className="mt-6 flex gap-3 rounded-2xl border border-dashed border-primary/30 bg-chip/60 p-4">
                <TruckIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-xs leading-6 text-muted">
                  <strong className="text-ink">Delivery note:</strong> Vendor confirms availability
                  after your order request. If an item is out of stock, you get an in-app swap
                  suggestion — approve or reject, no phone calls needed.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ===== RELATED ===== */}
        {related?.items?.length ? (
          <section className="mt-16">
            <Reveal className="heading-underline is-visible mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
                  You may also <span className="text-gradient">like</span>
                </h2>
                <p className="mt-1.5 text-sm font-medium text-muted">
                  More fresh picks from {p.category_name || 'this aisle'}
                </p>
              </div>
              <Link
                href={p.category_slug ? `/categories/${p.category_slug}` : '/products'}
                className="group shrink-0 rounded-xl border-2 border-primary/20 px-4 py-2.5 text-sm font-black text-primary transition hover:border-primary hover:bg-chip"
              >
                View all <ArrowRightIcon className="arrow-slide inline-block h-4 w-4" />
              </Link>
            </Reveal>
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {related.items
                .filter((r: any) => r.slug !== slug)
                .slice(0, 4)
                .map((r: any, i: number) => (
                  <Reveal key={r.id} delay={i * 90}>
                    <ProductCard product={r} />
                  </Reveal>
                ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* ===== BOTTOM CTA ===== */}
      <section className="container-eb pb-14 pt-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-primary via-primary-dark to-emerald-950 px-6 py-10 text-center text-white shadow-[0_20px_50px_-15px_rgba(13,61,20,0.5)] sm:px-8 sm:py-12">
            <div className="glow-blob -left-16 top-0 h-48 w-48 bg-accent/40" />
            <div className="glow-blob -right-10 bottom-0 h-48 w-48 bg-primary-light/60" style={{ animationDelay: '4s' }} />
            <div className="relative">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-accent-light">
                <BasketIcon className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                Building a bigger basket?
              </h2>
              <p className="mx-auto mt-2.5 max-w-lg text-sm leading-6 text-green-100/85 sm:text-base">
                Browse every aisle — vegetables, fruits, flowers, grocery and dairy — delivered in hours.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/products" className="btn-accent inline-flex items-center gap-2 !px-7 !py-3.5">
                  All Products <ArrowRightIcon className="arrow-slide h-4 w-4" />
                </Link>
                <Link href="/contact-us" className="btn-outline !border-white/70 !px-7 !py-3.5 !text-white hover:!bg-white/10">
                  Bulk Enquiry
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
