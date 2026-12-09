import type { Metadata } from 'next';
import Link from 'next/link';
import {
  UserIcon,
  PackageIcon,
  CreditCardIcon,
  SmartphoneIcon,
  GlobeIcon,
  ShieldIcon,
  CheckIcon,
  ArrowRightIcon,
  FileTextIcon,
} from '@/components/icons';
import Reveal from '@/components/Reveal';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Privacy Policy — EventoBhai',
  description:
    'How EventoBhai collects, uses and protects your personal data: profile, orders, payment handling, cookies, retention and your rights.',
  alternates: { canonical: '/privacy-policy' },
};

const DATA_CATEGORIES = [
  { Icon: UserIcon, t: 'Profile', d: 'Name, phone, addresses', c: 'text-emerald-600' },
  { Icon: PackageIcon, t: 'Orders', d: 'History, notes, ratings', c: 'text-orange-500' },
  { Icon: CreditCardIcon, t: 'Payments', d: 'Advance & refunds only', c: 'text-sky-600' },
  { Icon: SmartphoneIcon, t: 'Device', d: 'App version, OS, logs', c: 'text-primary' },
];

const SECTIONS = [
  {
    id: 'collect',
    t: '1. Information We Collect',
    b: [
      'Profile data: your name, mobile number (verified by OTP), delivery addresses and optional email.',
      'Order data: items ordered, quantities, delivery slot, replacement approvals, ratings and support messages.',
      'Technical data: app version, device OS, IP-derived region and crash logs used to keep the service stable.',
    ],
  },
  {
    id: 'use',
    t: '2. How We Use Your Information',
    b: [
      'To create your account, verify you via OTP, process orders and send WhatsApp invoice PDFs.',
      'To assign the right verified vendor, route delivery (door, porter or pickup) and provide live tracking.',
      'To answer support requests, prevent fraud and improve the catalogue you see.',
    ],
  },
  {
    id: 'payment',
    t: '3. Payment Data',
    b: [
      'EventoBhai never stores full card numbers, CVV or UPI PINs. The checkout runs on a mock gateway prepared for Razorpay; when live, Razorpay handles card/UPI data under PCI-DSS compliance.',
      'We only keep the advance amount, payment status and reference ID needed for refunds.',
      'Balance payment happens at delivery — handled by the vendor as cash, UPI or card at handover.',
    ],
  },
  {
    id: 'share',
    t: '4. When We Share Data',
    b: [
      'With the fulfilling vendor: name, phone and delivery address so the order can be packed and delivered.',
      'With delivery partners (or porter services you choose): minimum details required for handover.',
      'With authorities only when legally required, or to protect users from fraud and abuse.',
      'We never sell your personal data to advertisers or brokers.',
    ],
  },
  {
    id: 'cookies',
    t: '5. Cookies & Local Storage',
    b: [
      'The website uses essential cookies and local storage to keep you logged in, remember cart items and secure sessions.',
      'We may use privacy-friendly analytics to count visits and popular pages. No cross-site ad tracking.',
      'You can clear cookies in your browser anytime; doing so will sign you out and reset the cart.',
    ],
  },
  {
    id: 'retention',
    t: '6. Data Retention',
    b: [
      'Order and invoice records are kept for as long as needed for accounting and dispute handling under Indian law.',
      'Inactive accounts may be deleted after 24 months of no login, with prior notice on your registered number.',
      'OTP codes and session tokens expire automatically and are not kept longer than needed.',
    ],
  },
  {
    id: 'rights',
    t: '7. Your Rights',
    b: [
      'Access: ask us what personal data we hold about you.',
      'Correction: update name or addresses anytime in the app or by contacting support.',
      'Deletion: request account deletion — we remove personal data except records we must retain by law.',
      'Withdraw consent: stop marketing messages by replying STOP on WhatsApp or toggling preferences in-app.',
    ],
  },
  {
    id: 'security',
    t: '8. Security',
    b: [
      'OTP-based login, encrypted transport (HTTPS), parameterised database queries and role-based access control protect your data.',
      'Staff access to personal data is limited to what operations require and is audited.',
      'No system is 100% secure — if we ever learn of a breach affecting you, we will notify you and the authorities as required.',
    ],
  },
  {
    id: 'children',
    t: '9. Children',
    b: [
      'EventoBhai is not directed at children under 18. We do not knowingly collect data from minors. Guardians who believe a minor has shared data with us should contact support for deletion.',
    ],
  },
  {
    id: 'changes',
    t: '10. Changes to This Policy',
    b: [
      'We may update this policy as the product evolves. Material changes will be announced in-app or on WhatsApp; the “Last updated” date at the top will change accordingly.',
    ],
  },
  {
    id: 'contact',
    t: '11. Contact',
    b: [
      'Privacy questions or data requests: support@eventobhai.com · +91 98765 43210 (Mon–Sat, 9 AM – 8 PM). You can also use the contact form on our website.',
    ],
  },
];

export default function PrivacyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy — EventoBhai',
    url: '/privacy-policy',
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
            / <span className="text-white">Privacy Policy</span>
          </nav>

          <span
            className="enter-up badge inline-flex items-center gap-1.5 !bg-white/15 !px-4 !py-1.5 !text-accent-light"
            style={{ '--enter-delay': '80ms' } as React.CSSProperties}
          >
            <ShieldIcon className="h-3.5 w-3.5" />
            Last updated: 7 December 2026
          </span>

          <h1
            className="enter-up mt-5 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl"
            style={{ '--enter-delay': '200ms' } as React.CSSProperties}
          >
            Privacy <span className="text-gradient">Policy</span>
          </h1>
          <p
            className="enter-up mt-4 max-w-xl text-lg leading-8 text-green-100/90"
            style={{ '--enter-delay': '340ms' } as React.CSSProperties}
          >
            Your data stays yours. Here&apos;s exactly what we collect, why we need it and how we
            keep it safe — no jargon.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden>
          <svg viewBox="0 0 1440 70" fill="none" className="h-12 w-full sm:h-16">
            <path d="M0 70V28c180-28 360-28 540 0s360 28 540 0 270-28 360-14v56H0z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* ===== DATA CATEGORY CHIPS ===== */}
      <section className="container-eb -mt-3 pt-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {DATA_CATEGORIES.map((h, i) => (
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
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <nav aria-label="On this page" className="rounded-2xl border border-line bg-surface p-4 shadow-sm lg:p-5">
              <p className="mb-3 text-xs font-black uppercase tracking-wider text-muted">On this page</p>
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
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Want your data deleted?</h2>
              <p className="mx-auto mt-3 max-w-lg text-green-100/85">
                Send a deletion request from your registered number — we&apos;ll process it and confirm on WhatsApp.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link href="/contact-us" className="btn-accent inline-flex items-center gap-2 !px-8 !py-3.5 !text-base">
                  Contact Support <ArrowRightIcon className="arrow-slide h-4 w-4" />
                </Link>
                <Link href="/terms" className="btn-outline !border-white/70 !text-white hover:!bg-white/10">
                  Read Terms
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
