import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import FaqAccordion, { type Faq } from '@/components/FaqAccordion';
import { ArrowRightIcon, WhatsAppIcon, FileTextIcon } from '@/components/icons';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'FAQs — Orders, Payments, Delivery & Vendors | EventoBhai',
  description:
    'Answers to common EventoBhai questions: 20% advance payments, 2–4h delivery, replacements, refunds, vendor onboarding and bulk wedding orders.',
  alternates: { canonical: '/faqs' },
};

const FAQS: Faq[] = [
  // Orders & Delivery
  {
    cat: 'Orders & Delivery',
    q: 'How fast is delivery?',
    a: 'Most orders arrive within 2–4 hours inside our service areas (Delhi NCR and nearby), after the vendor accepts and the 20% advance is paid. You can also choose a slot that suits you at checkout.',
  },
  {
    cat: 'Orders & Delivery',
    q: 'What delivery options do I have?',
    a: 'Three options: door delivery to your address, porter-assisted delivery for buildings without lifts, or self-pickup from the vendor. Fees, if any, are shown before you pay the advance.',
  },
  {
    cat: 'Orders & Delivery',
    q: 'Can I track my order?',
    a: 'Yes. Every confirmed order shows live status in the app — accepted, packing, out for delivery and delivered. You also get WhatsApp updates along the way.',
  },
  {
    cat: 'Orders & Delivery',
    q: 'Do you deliver for events outside homes?',
    a: 'Yes — weddings, pandals, offices and banquet halls are all fine. Add the venue details in the order note and our delivery partner will coordinate with your event contact.',
  },

  // Payments
  {
    cat: 'Payments',
    q: 'Why do I have to pay only 20% in advance?',
    a: 'The 20% advance confirms your order with the vendor and reserves the stock. The remaining 80% is paid only after you receive and check the goods — zero risk on the balance.',
  },
  {
    cat: 'Payments',
    q: 'Which payment methods are supported?',
    a: 'Advance can be paid with UPI, cards or netbanking through our checkout (currently a mock gateway prepared for Razorpay). The balance can be cash, UPI or card at delivery, depending on the vendor.',
  },
  {
    cat: 'Payments',
    q: 'Is my card data safe?',
    a: 'EventoBhai never stores card numbers, CVV or UPI PINs. When the live gateway is enabled, Razorpay processes payments under PCI-DSS; we only keep the amount, status and reference ID for refunds.',
  },
  {
    cat: 'Payments',
    q: 'When do I get my invoice?',
    a: 'A WhatsApp invoice PDF is sent after the vendor packs your order — before dispatch — so you can verify items and amounts in advance.',
  },

  // Replacements
  {
    cat: 'Replacements',
    q: 'An item is out of stock — what happens?',
    a: 'Your vendor suggests a replacement (same or better quality, adjusted price). Nothing is swapped without your in-app approval. You can also reject and get that item’s value refunded.',
  },
  {
    cat: 'Replacements',
    q: 'What if items arrive damaged or wrong?',
    a: 'Report within 24 hours of delivery with photos on WhatsApp or the contact form. Verified claims get a replacement on the next slot or a refund to the original payment method.',
  },
  {
    cat: 'Replacements',
    q: 'How long does a refund take?',
    a: 'Approved refunds are initiated immediately and usually reach you within 3–5 business days, depending on your bank or wallet.',
  },
  {
    cat: 'Replacements',
    q: 'Can I cancel after paying the advance?',
    a: 'Yes. Before the vendor starts packing, the full advance is refunded. Once packing is done, value of packed items may be deducted. Event orders follow the 48-hour event cancellation rule.',
  },

  // Vendors
  {
    cat: 'Vendors',
    q: 'How do I become a vendor on EventoBhai?',
    a: 'Tap Vendor Onboarding on the contact form or WhatsApp us. We verify your shop, do a quick walkthrough of quality standards, and you can start listing the same day after approval.',
  },
  {
    cat: 'Vendors',
    q: 'Is there any upfront cost to join?',
    a: 'No. Listing is free — we earn a small commission only on completed orders. You keep control of your pricing and stock.',
  },
  {
    cat: 'Vendors',
    q: 'When do I get my settlements?',
    a: 'Earnings from delivered orders (minus commission) settle to your registered bank account on a weekly cycle, visible anytime in the vendor app dashboard.',
  },

  // Events & Bulk
  {
    cat: 'Events & Bulk',
    q: 'How do bulk wedding / event orders work?',
    a: 'Share your date and quantity list — a dedicated vendor confirms availability, locks a quote and reserves stock. Pay 20% advance to confirm; the rest on delivery. You get a quantity sheet, WhatsApp invoice and live tracking.',
  },
  {
    cat: 'Events & Bulk',
    q: 'How close to the event can I place a bulk order?',
    a: 'Ideally 48+ hours before dispatch for large quantities. Shorter notice is possible for stock items — WhatsApp us and we will check with vendors in real time.',
  },
  {
    cat: 'Events & Bulk',
    q: 'What if the event is cancelled?',
    a: 'Cancel more than 48 hours before dispatch for a full advance refund. Inside 48 hours, advance may be adjusted against sourcing already done for you — we always show the numbers first.',
  },

  // Account
  {
    cat: 'Account',
    q: 'How do I log in?',
    a: 'Just enter your mobile number and the OTP sent by SMS — no passwords to remember. Your session stays secure on your device.',
  },
  {
    cat: 'Account',
    q: 'Can I use the site without the app?',
    a: 'Absolutely. Browse categories and products on the website, place orders and track them — the same account works across web and app.',
  },
  {
    cat: 'Account',
    q: 'How do I delete my account and data?',
    a: 'Send a deletion request from your registered number via the contact form or WhatsApp. We remove personal data and keep only records we must retain by law.',
  },
];

export default function FaqsPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-primary-dark text-white">
        <div className="glow-blob -left-20 -top-24 h-72 w-72 bg-accent/70" />
        <div className="glow-blob right-14 top-1/4 h-72 w-72 bg-primary-light/80" style={{ animationDelay: '3s' }} />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }}
          aria-hidden
        />

        <div className="container-eb relative py-16 text-center md:py-20">
          <nav aria-label="Breadcrumb" className="enter-up mb-5 text-xs font-semibold text-green-200/70" style={{ '--enter-delay': '0ms' } as React.CSSProperties}>
            <Link href="/" className="transition hover:text-accent-light">
              Home
            </Link>{' '}
            / <span className="text-white">FAQs</span>
          </nav>

          <span
            className="enter-up badge inline-flex items-center gap-1.5 !bg-white/15 !px-4 !py-1.5 !text-accent-light"
            style={{ '--enter-delay': '80ms' } as React.CSSProperties}
          >
            <FileTextIcon className="h-3.5 w-3.5" />
            {FAQS.length} answers · updated regularly
          </span>

          <h1
            className="enter-up mx-auto mt-5 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl"
            style={{ '--enter-delay': '200ms' } as React.CSSProperties}
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </h1>
          <p
            className="enter-up mx-auto mt-4 max-w-xl text-lg leading-8 text-green-100/90"
            style={{ '--enter-delay': '340ms' } as React.CSSProperties}
          >
            Orders, advances, refunds, vendors and bulk events — everything you asked, answered in
            one place.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden>
          <svg viewBox="0 0 1440 70" fill="none" className="h-12 w-full sm:h-16">
            <path d="M0 70V28c180-28 360-28 540 0s360 28 540 0 270-28 360-14v56H0z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* ===== ACCORDION + SEARCH ===== */}
      <section className="container-eb py-14">
        <Reveal>
          <FaqAccordion faqs={FAQS} />
        </Reveal>
      </section>

      {/* ===== STILL STUCK CTA ===== */}
      <section className="container-eb pb-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-accent via-orange-500 to-orange-600 px-8 py-12 text-center text-white shadow-[0_20px_50px_-15px_rgba(245,124,0,0.5)]">
            <div
              className="pointer-events-none absolute -inset-x-20 -top-24 h-40 -skew-x-12 bg-white/20 opacity-0 transition-all duration-700 hover:left-full hover:opacity-100"
              aria-hidden
            />
            <div className="relative">
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Still stuck? Ask a human 🙋</h2>
              <p className="mx-auto mt-3 max-w-lg text-orange-50">
                WhatsApp is the fastest — average reply under 2 hours, Mon to Sat.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-black text-accent shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/80 px-8 py-4 text-sm font-black text-white transition hover:bg-white/15"
                >
                  Contact Form <ArrowRightIcon className="arrow-slide h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
