import type { Metadata } from 'next';
import Link from 'next/link';
import { apiGet } from '@/lib/api';
import Reveal from '@/components/Reveal';
import { SITE, absoluteUrl } from '@/lib/site';
import {
  LeafIcon,
  ZapIcon,
  CreditCardIcon,
  RefreshIcon,
  HomeIcon,
  StoreIcon,
  PartyIcon,
  SmartphoneIcon,
  GlobeIcon,
  ShieldIcon,
  HeartIcon,
  SparklesIcon,
  CheckIcon,
  CartIcon,
  ArrowRightIcon,
} from '@/components/icons';

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const page = await apiGet<any>('/website/pages/about-us', 300);
  const title = page?.seo_title || 'About Us — Fresh Produce for Events & Daily Life';
  const description =
    (page?.seo_description ||
      'EventoBhai delivers fresh vegetables, fruits, flowers and grocery for weddings, events and daily needs. Pay just 20% advance, rest on delivery.'
    ).slice(0, 160);
  return {
    title,
    description,
    alternates: { canonical: '/about-us' },
    openGraph: { title, description, url: absoluteUrl('/about-us') },
  };
}

const VALUES = [
  {
    Icon: LeafIcon,
    c: 'text-emerald-600',
    t: 'Farm Fresh',
    d: 'Sourced daily from trusted local vendors and farms — nothing sits in cold storage for days.',
  },
  {
    Icon: ZapIcon,
    c: 'text-amber-500',
    t: 'Lightning Delivery',
    d: 'Delivery, Porter or Self-Pickup — choose what works. Most orders land in 2–4 hours.',
  },
  {
    Icon: CreditCardIcon,
    c: 'text-sky-600',
    t: 'Only 20% Advance',
    d: 'Pay a small advance online to confirm your order. The rest, after you receive it. Zero risk.',
  },
  {
    Icon: RefreshIcon,
    c: 'text-orange-500',
    t: 'Easy Replacements',
    d: 'Out of stock? Your vendor suggests a swap and you approve it in-app. No phone tag.',
  },
];

const STEPS = [
  {
    n: '01',
    t: 'Browse & Order',
    d: 'Pick fresh vegetables, fruits, flowers or grocery — individually or in bulk for events.',
  },
  {
    n: '02',
    t: 'Pay 20% Advance',
    d: 'Confirm your order with a small advance through our secure mock-friendly checkout.',
  },
  {
    n: '03',
    t: 'Vendor Packs',
    d: 'A verified vendor packs your order and sends a WhatsApp invoice PDF before dispatch.',
  },
  {
    n: '04',
    t: 'Delivered — Pay Rest',
    d: 'Receive it fresh, pay the balance on delivery. Track every step live in the app.',
  },
];

const AUDIENCE = [
  {
    Icon: HomeIcon,
    c: 'text-emerald-600',
    t: 'Customers',
    d: 'Households and hosts who want restaurant-quality fresh produce without the market run.',
    points: ['OTP login, saved addresses', 'Live order tracking', 'Ratings & easy refunds'],
  },
  {
    Icon: StoreIcon,
    c: 'text-sky-600',
    t: 'Vendors',
    d: 'Local shops and farmers who get a full digital storefront with zero upfront cost.',
    points: ['Order dashboard & analytics', 'Earnings + settlements', 'Coupons & ratings'],
  },
  {
    Icon: PartyIcon,
    c: 'text-orange-500',
    t: 'Events & Weddings',
    d: 'Bulk quantities for caterers and families — dedicated support for big-function orders.',
    points: ['Bulk order workflow', 'WhatsApp invoice PDF', 'Replacement approvals'],
  },
];

const PLATFORM = [
  { Icon: SmartphoneIcon, c: 'text-emerald-600', t: 'Customer App', d: 'React Native (Expo) — shop, track, pay and rate on the go.' },
  { Icon: StoreIcon, c: 'text-amber-600', t: 'Vendor App', d: 'Accept orders, manage catalogue, watch earnings settle.' },
  { Icon: GlobeIcon, c: 'text-sky-600', t: 'SEO Website', d: 'Fast, discoverable storefront with sitemap and structured data.' },
  { Icon: ShieldIcon, c: 'text-primary', t: 'Admin Panel', d: 'Orders, vendors, CMS, finance and reports — one operations hub.' },
];

export default async function AboutPage() {
  const page = await apiGet<any>('/website/pages/about-us', 300);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About EventoBhai',
    description: SITE.description,
    url: absoluteUrl('/about-us'),
    mainEntity: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
      slogan: SITE.tagline,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-primary-dark text-white">
        <div className="glow-blob -left-20 -top-24 h-72 w-72 bg-accent/70" />
        <div className="glow-blob right-12 top-1/4 h-80 w-80 bg-primary-light/80" style={{ animationDelay: '3s' }} />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }}
          aria-hidden
        />

        <div className="container-eb relative py-20 md:py-28">
          <nav aria-label="Breadcrumb" className="enter-up mb-6 text-xs font-semibold text-green-200/70" style={{ '--enter-delay': '0ms' } as React.CSSProperties}>
            <Link href="/" className="transition hover:text-accent-light">
              Home
            </Link>{' '}
            / <span className="text-white">About Us</span>
          </nav>

          <span
            className="enter-up badge inline-flex items-center gap-1.5 !bg-white/15 !px-4 !py-1.5 !text-accent-light"
            style={{ '--enter-delay': '80ms' } as React.CSSProperties}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
            </span>
            Our Story
          </span>

          <h1
            className="enter-up mt-5 max-w-3xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ '--enter-delay': '200ms' } as React.CSSProperties}
          >
            Fresh produce for <span className="text-gradient">your events</span> — and every day.
          </h1>

          <p
            className="enter-up mt-5 max-w-2xl text-lg leading-8 text-green-100/90"
            style={{ '--enter-delay': '340ms' } as React.CSSProperties}
          >
            <strong className="text-accent-light">{SITE.tagline}</strong> — EventoBhai is the
            marketplace where hosts, families and shops source fresh vegetables, fruits, flowers and
            grocery for weddings, functions and daily kitchens. Pay just 20% advance; we handle the
            rest.
          </p>

          <div
            className="enter-up mt-9 flex flex-wrap gap-4"
            style={{ '--enter-delay': '480ms' } as React.CSSProperties}
          >
            <Link href="/products" className="btn-accent inline-flex items-center gap-2 !px-8 !py-3.5 !text-base pulse-soft">
              <CartIcon className="h-5 w-5" />
              Start Shopping
            </Link>
            <Link href="/contact-us" className="btn-outline inline-flex items-center gap-2 !border-white/70 !text-white hover:!bg-white/10">
              Talk to Us <ArrowRightIcon className="arrow-slide h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden>
          <svg viewBox="0 0 1440 70" fill="none" className="h-12 w-full sm:h-16">
            <path d="M0 70V28c180-28 360-28 540 0s360 28 540 0 270-28 360-14v56H0z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="container-eb -mt-4 py-12">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {[
            { v: '5', l: 'Fresh Categories', s: 'Veg · Fruit · Flower · Grocery · Dairy' },
            { v: '20%', l: 'Advance Only', s: 'Rest after you receive the order' },
            { v: '2–4h', l: 'Delivery Window', s: 'Delivery · Porter · Self-pickup' },
            { v: '100%', l: 'Freshness Promise', s: 'Sourced daily, never stockpiled' },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 100}>
              <div className="card lift-hover h-full text-center !p-6">
                <div className="text-gradient text-4xl font-black tracking-tight sm:text-5xl">{s.v}</div>
                <div className="mt-2 text-sm font-black text-ink">{s.l}</div>
                <div className="mt-1 text-xs font-medium text-muted">{s.s}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== STORY / MISSION ===== */}
      <section className="container-eb py-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="heading-underline is-visible">
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Why we built <span className="text-gradient">EventoBhai</span>
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-8 text-muted">
              <p>
                Planning a wedding or function means juggling caterers, decorators — and then
                realizing you still need <strong className="text-ink">20 kg of tomatoes, a truckload
                of flowers and enough fruit for 200 guests</strong>. The market run eats a full day,
                prices shift by the hour, and quality is a gamble.
              </p>
              <p>
                EventoBhai fixes that. One platform connects you to{' '}
                <strong className="text-ink">verified local vendors</strong> who pack fresh produce
                for your event — with live tracking, WhatsApp invoice PDFs and a fair{' '}
                <strong className="text-ink">20% advance</strong> model that keeps your money safe
                until delivery.
              </p>
              <p>
                The same stack powers <strong className="text-ink">daily grocery runs</strong> — so
                your kitchen gets farm-fresh quality without the market trip, every week.
              </p>
            </div>
            <div className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-chip px-5 py-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-red-500 shadow-sm">
                <HeartIcon className="h-6 w-6" />
              </span>
              <div>
                <div className="text-sm font-black text-primary">{SITE.tagline}</div>
                <div className="text-xs font-semibold text-muted">Fresh · Fast · Fair for everyone</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative rounded-[2rem] bg-gradient-to-br from-primary via-primary-dark to-emerald-950 p-8 text-white shadow-[0_25px_60px_-20px_rgba(13,61,20,0.5)] sm:p-10">
              <div className="glow-blob -right-10 -top-10 h-40 w-40 bg-accent/40" />
              <div className="relative">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <SparklesIcon className="h-8 w-8 text-accent-light" />
                </div>
                <h3 className="text-2xl font-black">Our Mission</h3>
                <p className="mt-3 leading-7 text-green-100/90">
                  Make fresh produce as easy to order as sending a message — for every event, every
                  family, every vendor in India.
                </p>
                <ul className="mt-6 space-y-3 text-sm font-semibold">
                  {[
                    'Zero-risk payments with 20% advance',
                    'Fair prices locked before you confirm',
                    'Vendors earn more with digital tools',
                    'Less food waste, more farm-to-door freshness',
                  ].map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                        <CheckIcon className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-green-50">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="container-eb py-14">
        <Reveal className="heading-underline is-visible mb-10">
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
            What we <span className="text-gradient">stand for</span>
          </h2>
          <p className="mt-2 text-sm font-medium text-muted">Four promises on every order</p>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((f, i) => (
            <Reveal key={f.t} delay={i * 110}>
              <div className="card lift-hover group relative h-full overflow-hidden !p-7">
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-chip opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden
                />
                <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-chip to-accent/15 transition duration-500 group-hover:from-accent/25">
                  <f.Icon className={`h-8 w-8 ${f.c}`} />
                </div>
                <h3 className="relative font-black text-ink">{f.t}</h3>
                <p className="relative mt-2 text-sm leading-6 text-muted">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="bg-surface py-16">
        <div className="container-eb">
          <Reveal className="heading-underline is-visible mb-12">
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              How it <span className="text-gradient">works</span>
            </h2>
            <p className="mt-2 text-sm font-medium text-muted">From cart to doorstep in four steps</p>
          </Reveal>

          <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* connector line */}
            <div
              className="absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-primary/30 via-accent/50 to-primary/30 lg:block"
              aria-hidden
            />
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 130} className="relative">
                <div className="card lift-hover relative h-full !p-6 text-center">
                  <div className="relative z-10 mx-auto -mt-12 mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-lg font-black text-white shadow-lg ring-4 ring-surface">
                    {s.n}
                  </div>
                  <h3 className="font-black text-ink">{s.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BUILT FOR EVERYONE ===== */}
      <section className="container-eb py-16">
        <Reveal className="heading-underline is-visible mb-10">
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Built for <span className="text-gradient">everyone</span>
          </h2>
          <p className="mt-2 text-sm font-medium text-muted">One marketplace, three winners</p>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-3">
          {AUDIENCE.map((a, i) => (
            <Reveal key={a.t} delay={i * 120}>
              <div className="card lift-hover group flex h-full flex-col !p-7">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-chip to-accent/15 transition duration-500 group-hover:from-accent/25">
                  <a.Icon className={`h-8 w-8 ${a.c}`} />
                </div>
                <h3 className="text-lg font-black text-ink">{a.t}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{a.d}</p>
                <ul className="mt-4 space-y-2">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-xs font-bold text-primary">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== PLATFORM ===== */}
      <section className="bg-surface py-16">
        <div className="container-eb">
          <Reveal className="heading-underline is-visible mb-12 text-center">
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
              One <span className="text-gradient">ecosystem</span>
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm font-medium text-muted">
              Four products, one fresh-produce backbone
            </p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM.map((p, i) => (
              <Reveal key={p.t} delay={i * 110}>
                <div className="card lift-hover group h-full text-center !p-7">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-chip to-accent/20 transition duration-500 group-hover:scale-110 group-hover:from-accent/30">
                    <p.Icon className={`h-8 w-8 ${p.c}`} />
                  </div>
                  <h3 className="font-black text-ink">{p.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CMS note (admin content, if any) ===== */}
      {page?.content && page.content.length > 400 ? (
        <section className="container-eb max-w-3xl py-10">
          <Reveal>
            <div
              className="cms-content rounded-2xl border border-line bg-surface p-8 text-[15px] leading-8 text-ink [&_a]:font-bold [&_a]:text-primary [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-black [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-bold [&_li]:ml-6 [&_li]:list-disc [&_p]:my-3 [&_strong]:text-primary"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          </Reveal>
        </section>
      ) : null}

      {/* ===== CTA ===== */}
      <section className="container-eb py-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-primary-dark px-8 py-14 text-center text-white">
            <div className="glow-blob -left-16 top-0 h-48 w-48 bg-accent/40" />
            <div className="glow-blob -right-10 bottom-0 h-48 w-48 bg-primary-light/60" style={{ animationDelay: '4s' }} />
            <div className="relative">
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                Ready to taste the difference?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-green-100/85">
                Order fresh for your next event or weekly kitchen — 20% advance, delivered in hours.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/products" className="btn-accent inline-flex items-center gap-2 !px-8 !py-3.5 !text-base">
                  Shop Now <ArrowRightIcon className="arrow-slide h-4 w-4" />
                </Link>
                <Link href="/contact-us" className="btn-outline !border-white/70 !text-white hover:!bg-white/10">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
