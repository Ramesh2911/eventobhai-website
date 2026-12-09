import type { Metadata } from 'next';
import Link from 'next/link';
import { apiGet } from '@/lib/api';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import {
  PhoneIcon,
  WhatsAppIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  ArrowRightIcon,
  BasketIcon,
} from '@/components/icons';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Contact Us — Help, Support & Bulk Enquiries | EventoBhai',
  description:
    'Talk to EventoBhai support: phone, WhatsApp, email and contact form. Order help, bulk event bookings, vendor onboarding and refunds.',
  alternates: { canonical: '/contact-us' },
};

const CHANNELS = [
  {
    Icon: PhoneIcon,
    title: 'Call us',
    value: '+91 98765 43210',
    sub: 'Mon–Sat · 9 AM – 8 PM',
    href: 'tel:+919876543210',
    gradient: 'from-emerald-500/15 to-lime-400/25',
    iconColor: 'text-emerald-600',
  },
  {
    Icon: WhatsAppIcon,
    title: 'WhatsApp',
    value: 'Chat instantly',
    sub: 'Fastest replies · invoices too',
    href: 'https://wa.me/919876543210',
    gradient: 'from-green-400/15 to-teal-400/25',
    iconColor: 'text-green-600',
  },
  {
    Icon: MailIcon,
    title: 'Email',
    value: 'support@eventobhai.com',
    sub: 'Replies within 24 hours',
    href: 'mailto:support@eventobhai.com',
    gradient: 'from-sky-400/15 to-blue-400/25',
    iconColor: 'text-sky-600',
  },
  {
    Icon: MapPinIcon,
    title: 'Service area',
    value: 'Delhi NCR & nearby',
    sub: 'Door delivery · Porter · Pickup',
    href: '/categories',
    gradient: 'from-orange-400/15 to-amber-400/25',
    iconColor: 'text-orange-600',
  },
];

const FAQS = [
  {
    q: 'How do bulk / event orders work?',
    a: 'Pick your quantities, share the event date, and a dedicated vendor confirms availability. You pay just 20% advance — the rest on delivery. You get a WhatsApp invoice PDF and live order tracking.',
  },
  {
    q: 'When will I get a reply?',
    a: 'WhatsApp and phone are answered within minutes during 9 AM – 8 PM (Mon–Sat). Emails and form submissions are usually answered within 24 hours.',
  },
  {
    q: 'How do I become a vendor?',
    a: 'Select “Vendor Onboarding” in the form above or WhatsApp us. We verify your shop details, do a quick walkthrough, and you can start listing the same day after approval.',
  },
  {
    q: 'What about refunds?',
    a: 'If items arrive damaged or wrong, report within 24 hours with photos — we refund to the original payment method within 3–5 business days.',
  },
];

const HOURS = [
  { day: 'Monday – Friday', time: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
  { day: 'Sunday', time: 'WhatsApp only · 10 AM – 4 PM' },
];

export default async function ContactUsPage() {
  const cms = await apiGet<any>('/website/pages/contact-us').catch(() => null);
  const page = cms?.data || cms || null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact EventoBhai',
    description: page?.seoDescription || 'Contact EventoBhai support for orders, bulk bookings and vendor onboarding.',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />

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
            / <span className="text-white">Contact Us</span>
          </nav>

          <span
            className="enter-up badge inline-flex items-center gap-1.5 !bg-white/15 !px-4 !py-1.5 !text-accent-light"
            style={{ '--enter-delay': '80ms' } as React.CSSProperties}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
            </span>
            We reply in ~2 hours
          </span>

          <h1
            className="enter-up mt-5 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl"
            style={{ '--enter-delay': '200ms' } as React.CSSProperties}
          >
            Let&apos;s <span className="text-gradient">Talk</span>
          </h1>
          <p
            className="enter-up mt-4 max-w-xl text-lg leading-8 text-green-100/90"
            style={{ '--enter-delay': '340ms' } as React.CSSProperties}
          >
            Order help, bulk event bookings, vendor onboarding or just a quick question — our team
            is one message away.
          </p>

          <div className="enter-up mt-8 flex flex-wrap gap-3" style={{ '--enter-delay': '480ms' } as React.CSSProperties}>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent inline-flex items-center gap-2 !px-7 !py-3.5 !text-base"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp Now
              <span className="arrow-slide">→</span>
            </a>
            <a
              href="tel:+919876543210"
              className="btn-outline inline-flex items-center gap-2 !border-white/70 !px-7 !py-3.5 !text-base !text-white hover:!bg-white/10"
            >
              <PhoneIcon className="h-5 w-5" />
              +91 98765 43210
            </a>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden>
          <svg viewBox="0 0 1440 70" fill="none" className="h-12 w-full sm:h-16">
            <path d="M0 70V28c180-28 360-28 540 0s360 28 540 0 270-28 360-14v56H0z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* ===== CHANNEL CARDS ===== */}
      <section className="container-eb -mt-3 pt-10">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {CHANNELS.map((ch, i) => (
            <Reveal key={ch.title} delay={i * 100}>
              <a
                href={ch.href}
                target={ch.href.startsWith('http') ? '_blank' : undefined}
                rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="card lift-hover group flex h-full flex-col !p-5 sm:!p-6"
              >
                <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${ch.gradient} transition duration-500 group-hover:scale-110`}>
                  <ch.Icon className={`h-7 w-7 ${ch.iconColor}`} />
                </div>
                <p className="text-xs font-black uppercase tracking-wider text-muted">{ch.title}</p>
                <p className="mt-1 break-words text-sm font-black leading-snug text-ink transition group-hover:text-primary">
                  {ch.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-muted">{ch.sub}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-black text-accent">
                  Reach out <ArrowRightIcon className="h-3.5 w-3.5 arrow-slide" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== FORM + SIDE INFO ===== */}
      <section className="container-eb py-12">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          {/* form */}
          <Reveal>
            <ContactForm />
          </Reveal>

          <div className="flex flex-col gap-6">
            {/* office hours */}
            <Reveal delay={120}>
              <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-chip text-primary">
                    <ClockIcon className="h-5 w-5" />
                  </span>
                  <h2 className="text-lg font-black text-ink">Support hours</h2>
                </div>
                <ul className="divide-y divide-line">
                  {HOURS.map((h) => (
                    <li key={h.day} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <span className="font-bold text-ink">{h.day}</span>
                      <span className="text-right font-semibold text-muted">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  Team online right now — avg reply under 2 hours
                </div>
              </div>
            </Reveal>

            {/* quick help */}
            <Reveal delay={220}>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-dark to-emerald-950 p-6 text-white shadow-[0_18px_45px_-18px_rgba(13,61,20,0.45)]">
                <div className="glow-blob -right-10 -top-10 h-40 w-40 bg-accent/40" />
                <div className="relative">
                  <h2 className="text-lg font-black">Need a quick answer?</h2>
                  <p className="mt-1.5 text-sm leading-6 text-green-100/85">
                    Most order questions are answered instantly on WhatsApp — invoices, tracking,
                    substitutions and more.
                  </p>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-black text-white shadow-lg shadow-orange-500/40 transition hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Open WhatsApp
                    <ArrowRightIcon className="h-4 w-4 arrow-slide" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* CMS note (optional) */}
            {page?.content ? (
              <Reveal delay={300}>
                <div className="rounded-3xl border border-line bg-surface p-6 text-sm leading-7 text-muted shadow-sm">
                  <h2 className="mb-2 text-base font-black text-ink">More ways to reach us</h2>
                  <div dangerouslySetInnerHTML={{ __html: page.content }} />
                </div>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="container-eb py-6">
        <Reveal className="heading-underline is-visible mb-8 text-center">
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Quick <span className="text-gradient">Questions</span>
          </h2>
          <p className="mt-3 text-sm font-medium text-muted">Answers before you even hit send</p>
        </Reveal>

        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 90}>
              <details name="contact-faq" className="group rounded-2xl border border-line bg-surface shadow-sm transition hover:border-primary/40 open:border-primary/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-black text-ink marker:hidden sm:text-base">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip text-primary transition group-open:rotate-45">
                    ＋
                  </span>
                </summary>
                <p className="border-t border-line px-5 py-4 text-sm leading-7 text-muted">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="container-eb pb-14 pt-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-primary via-primary-dark to-emerald-950 px-8 py-12 text-center text-white shadow-[0_20px_50px_-15px_rgba(13,61,20,0.5)]">
            <div className="glow-blob -left-16 top-0 h-48 w-48 bg-accent/40" />
            <div className="glow-blob -right-10 bottom-0 h-48 w-48 bg-primary-light/60" style={{ animationDelay: '4s' }} />
            <div className="relative">
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                Ready to order instead?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-green-100/85">
                Fresh vegetables, fruits, flowers and grocery — delivered in 2–4 hours with just
                20% advance.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link href="/products" className="btn-accent inline-flex items-center gap-2 !px-8 !py-3.5 !text-base">
                  Shop Fresh <ArrowRightIcon className="h-4 w-4 arrow-slide" />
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
