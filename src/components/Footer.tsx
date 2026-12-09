import Link from 'next/link';
import Image from 'next/image';
import { SITE } from '@/lib/site';
import { MailIcon, PhoneIcon, HeartIcon, WhatsAppIcon } from '@/components/icons';

export function Footer({ menus }: { menus?: { header: any[]; footer: any[] } | null }) {
  const footerLinks = menus?.footer?.length
    ? menus.footer.map((m: any) => ({ href: m.url, label: m.label }))
    : [
        { href: '/terms', label: 'Terms & Conditions' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/faqs', label: 'FAQs' },
      ];

  return (
    <footer className="mt-16 bg-primary-dark text-white">
      <div className="container-eb grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <Image
              src="/eventoBhai.jpeg"
              alt="EventoBhai"
              width={96}
              height={48}
              className="h-10 w-auto max-w-[160px] rounded-lg object-contain ring-2 ring-white/30"
            />
          </div>
          <p className="mt-3 max-w-md text-sm leading-6 text-green-200">{SITE.tagline}</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-green-100/80">{SITE.description}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 font-semibold transition hover:bg-white/20"
            >
              <MailIcon className="h-4 w-4 text-accent-light" />
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 font-semibold transition hover:bg-white/20"
            >
              <PhoneIcon className="h-4 w-4 text-accent-light" />
              {SITE.phone}
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 font-semibold transition hover:bg-white/20"
            >
              <WhatsAppIcon className="h-4 w-4 text-accent-light" />
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-accent">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-green-100/90">
            <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
            <li><Link href="/products" className="hover:text-white">All Products</Link></li>
            <li><Link href="/about-us" className="hover:text-white">About Us</Link></li>
            <li><Link href="/contact-us" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-accent">Legal</h3>
          <ul className="mt-4 space-y-2 text-sm text-green-100/90">
            {footerLinks.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-eb flex flex-col items-center justify-between gap-2 text-xs text-green-200/70 sm:flex-row">
          <p>© {new Date().getFullYear()} EventoBhai. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <HeartIcon className="h-3.5 w-3.5 text-red-400" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
