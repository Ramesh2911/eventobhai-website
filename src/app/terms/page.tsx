import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldIcon,
  CreditCardIcon,
  TruckIcon,
  RefreshIcon,
  PartyIcon,
  StoreIcon,
  FileTextIcon,
  CheckIcon,
  ArrowRightIcon,
} from '@/components/icons';
import Reveal from '@/components/Reveal';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Terms & Conditions — EventoBhai',
  description:
    'Terms governing your use of EventoBhai: orders, 20% advance payments, delivery, replacements, bulk event orders and vendor obligations.',
  alternates: { canonical: '/terms' },
};

const SECTIONS = [
  {
    id: 'acceptance',
    t: '1. Acceptance of Terms',
    b: [
      'By accessing EventoBhai (website, customer app or vendor app) you agree to these Terms & Conditions. If you do not agree, please do not use the platform.',
      'These terms apply to all visitors, customers, vendors and partners using EventoBhai in any form.',
    ],
  },
  {
    id: 'account',
    t: '2. Account & OTP Login',
    b: [
      'Accounts are created with a mobile number verified via OTP. You are responsible for all activity under your number.',
      'Provide accurate name, phone and delivery details. Notify us immediately of any unauthorised use of your account.',
    ],
  },
  {
    id: 'catalogue',
    t: '3. Catalogue, Pricing & Availability',
    b: [
      'Product prices, units and availability are set by verified vendors and may change with city, season and demand.',
      'Images are indicative; actual produce may vary slightly in size and colour. Weight-based items are fulfilled as close to the requested quantity as possible.',
    ],
  },
  {
    id: 'orders',
    t: '4. Orders & Confirmation',
    b: [
      'An order request is confirmed only after the vendor accepts it and the 20% advance payment succeeds.',
      'You receive a WhatsApp invoice PDF after packing. Vendor may suggest replacements for out-of-stock items — replacements apply only after your in-app approval.',
    ],
  },
  {
    id: 'payments',
    t: '5. Payments — 20% Advance',
    b: [
      'Bulk and standard orders require a 20% advance online to confirm. The remaining balance is paid on delivery (cash, UPI or card as offered at handover).',
      'The current checkout runs on a mock payment gateway prepared for Razorpay integration. No real card or UPI credentials are stored by EventoBhai.',
      'Failed or cancelled advances release the order automatically. Advance amounts are refundable as per the Replacements & Refunds section below.',
    ],
  },
  {
    id: 'delivery',
    t: '6. Delivery',
    b: [
      'Standard delivery window is 2–4 hours inside service areas (Delhi NCR and nearby), subject to vendor acceptance and traffic.',
      'Choose door delivery, porter-assisted delivery or self-pickup at checkout. Delivery fees, if any, are shown before you pay the advance.',
      'Risk in the goods passes to you on delivery at your address or pickup point.',
    ],
  },
  {
    id: 'refunds',
    t: '7. Replacements & Refunds',
    b: [
      'Damaged, wrong or missing items must be reported within 24 hours of delivery with photos via WhatsApp or the support form.',
      'Approved refunds return to the original payment method within 3–5 business days. Advance is fully refunded if the vendor cancels or the order is not delivered.',
    ],
  },
  {
    id: 'bulk',
    t: '8. Bulk & Event Orders',
    b: [
      'Wedding and function orders are handled by a dedicated vendor with a written quote, quantity sheet and expected dispatch time.',
      'Event dates are reserved only after the 20% advance. Cancellations more than 48 hours before dispatch are fully refundable; later cancellations may forfeit advance to cover sourcing.',
    ],
  },
  {
    id: 'vendors',
    t: '9. Vendor Obligations',
    b: [
      'Vendors must list accurate stock, honour confirmed prices, pack hygienically and share invoices through the platform only.',
      'Repeated cancellations, substandard quality or fraudulent listings may lead to suspension of the vendor account and withheld settlements under investigation.',
    ],
  },
  {
    id: 'ip',
    t: '10. Intellectual Property',
    b: [
      'The EventoBhai name, logo, design, text and software belong to EventoBhai or its licensors. You may not copy, modify or redistribute them without written permission.',
      'Vendors retain rights to their own product images and listings, and grant EventoBhai a licence to display them on the platform.',
    ],
  },
  {
    id: 'liability',
    t: '11. Limitation of Liability',
    b: [
      'To the maximum extent permitted by law, EventoBhai is not liable for indirect or consequential losses arising from delivery delays, force majeure or third-party vendor conduct.',
      'Our total liability for any claim is limited to the value of the order paid for the affected goods.',
    ],
  },
  {
    id: 'termination',
    t: '12. Termination',
    b: [
      'We may suspend or terminate accounts that violate these terms, abuse staff, commit fraud or harm other users.',
      'You may stop using the platform at any time; outstanding delivered orders remain payable.',
    ],
  },
  {
    id: 'law',
    t: '13. Governing Law',
    b: [
      'These terms are governed by the laws of India. Courts at Delhi shall have exclusive jurisdiction over any dispute.',
    ],
  },
  {
    id: 'contact',
    t: '14. Contact',
    b: [
      'Questions about these terms: support@eventobhai.com · +91 98765 43210 (Mon–Sat, 9 AM – 8 PM). Or use the contact form on our website.',
    ],
  },
];

const HIGHLIGHTS = [
  { Icon: CreditCardIcon, t: '20% advance', d: 'Rest on delivery', c: 'text-sky-600' },
  { Icon: TruckIcon, t: '2–4h delivery', d: 'Door · Porter · Pickup', c: 'text-orange-500' },
  { Icon: RefreshIcon, t: '24h reporting', d: 'Damaged or wrong items', c: 'text-emerald-600' },
  { Icon: ShieldIcon, t: 'Fair terms', d: 'Clear refunds & liability', c: 'text-primary' },
];

export default function TermsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Terms & Conditions — EventoBhai',
    url: '/terms',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-primary-dark text-white">
        <div className="glow-blob -left-20 -top-24 h-72 w-72 bg-accent/70" />
        <div className="glow-blob right-14 top-1/4 h-72 w-72 bg-primary-light/80" style={{ animationDelay: '3s' }} />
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
            / <span className="text-white">Terms & Conditions</span>
          </nav>

          <span
            className="enter-up badge inline-flex items-center gap-1.5 !bg-white/15 !px-4 !py-1.5 !text-accent-light"
            style={{ '--enter-delay': '80ms' } as React.CSSProperties}
          >
            <FileTextIcon className="h-3.5 w-3.5" />
            Last updated: 7 December 2026
          </span>

          <h1
            className="enter-up mt-5 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl"
            style={{ '--enter-delay': '200ms' } as React.CSSProperties}
          >
            Terms & <span className="text-gradient">Conditions</span>
          </h1>
          <p
            className="enter-up mt-4 max-w-xl text-lg leading-8 text-green-100/90"
            style={{ '--enter-delay': '340ms' } as React.CSSProperties}
          >
            The ground rules for shopping, paying and delivering on EventoBhai — written in plain
            language, for customers and vendors alike.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden>
          <svg viewBox="0 0 1440 70" fill="none" className="h-12 w-full sm:h-16">
            <path d="M0 70V28c180-28 360-28 540 0s360 28 540 0 270-28 360-14v56H0z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* ===== HIGHLIGHT CHIPS ===== */}
      <section className="container-eb -mt-3 pt-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.t} delay={i * 90}>
              <div className="card lift-hover flex h-full items-center gap-3 !p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-chip">
                  <h.Icon className={`h-5 w-5 ${h.c}`} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-black text-ink">{h.t}</p>
                  <p className="truncate text-xs font-medium text-muted">{h.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== TOC + CONTENT ===== */}
      <section className="container-eb grid gap-10 py-12 lg:grid-cols-[280px_1fr]">
        {/* TOC — chips on mobile, sticky list on desktop */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <nav aria-label="On this page" className="rounded-2xl border border-line bg-surface p-4 shadow-sm lg:p-5">
              <p className="mb-3 text-xs font-black uppercase tracking-wider text-muted">On this page</p>
              {/* mobile: horizontal scroll */}
              <div className="-mx-1 flex gap-2 overflow-x-auto pb-1 lg:mx-0 lg:block lg:space-y-1.5 lg:overflow-visible lg:pb-0">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block shrink-0 rounded-full border border-line bg-bg px-3.5 py-2 text-xs font-semibold text-muted transition hover:border-primary hover:text-primary lg:rounded-lg lg:border-0 lg:bg-transparent lg:px-3 lg:py-2 lg:text-sm"
                  >
                    {s.t}
                  </a>
                ))}
              </div>
            </nav>
          </Reveal>
        </aside>

        {/* sections */}
        <div className="flex flex-col gap-6">
          {SECTIONS.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 60}>
              <article id={s.id} className="scroll-mt-24 rounded-2xl border border-line bg-surface p-6 shadow-sm transition hover:border-primary/30 sm:p-8">
                <h2 className="flex items-start gap-3 text-lg font-black tracking-tight text-ink sm:text-xl">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-black text-white">
                    <CheckIcon className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {s.t}
                </h2>
                <div className="mt-4 space-y-3 text-[15px] leading-7 text-muted">
                  {s.b.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="container-eb pb-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-primary via-primary-dark to-emerald-950 px-8 py-12 text-center text-white shadow-[0_20px_50px_-15px_rgba(13,61,20,0.5)]">
            <div className="glow-blob -left-16 top-0 h-48 w-48 bg-accent/40" />
            <div className="glow-blob -right-10 bottom-0 h-48 w-48 bg-primary-light/60" style={{ animationDelay: '4s' }} />
            <div className="relative">
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Questions about these terms?</h2>
              <p className="mx-auto mt-3 max-w-lg text-green-100/85">
                Our support team is one message away — Mon to Sat, 9 AM to 8 PM.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link href="/contact-us" className="btn-accent inline-flex items-center gap-2 !px-8 !py-3.5 !text-base">
                  Contact Us <ArrowRightIcon className="arrow-slide h-4 w-4" />
                </Link>
                <Link href="/faqs" className="btn-outline !border-white/70 !text-white hover:!bg-white/10">
                  Browse FAQs
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
