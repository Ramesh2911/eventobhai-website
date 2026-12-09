'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';
import { MenuIcon, XIcon, PhoneIcon, WhatsAppIcon, ArrowRightIcon } from '@/components/icons';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },
  { href: '/categories', label: 'Categories' },
  { href: '/products', label: 'Product' },
  { href: '/contact-us', label: 'Contact' },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-line bg-surface text-ink transition active:scale-95"
      >
        {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>

      {open ? (
        <div className="fixed inset-x-0 top-16 z-50 border-b border-line bg-surface/98 shadow-2xl backdrop-blur md:hidden">
          <nav aria-label="Mobile" className="container-eb flex flex-col gap-1 py-4">
            {nav.map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-black transition ${
                    active ? 'bg-primary text-white' : 'text-ink hover:bg-chip hover:text-primary'
                  }`}
                >
                  {n.label}
                  <ArrowRightIcon className={`h-4 w-4 ${active ? 'text-white' : 'text-muted'}`} />
                </Link>
              );
            })}

            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-4">
              <a
                href={`tel:${SITE.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary px-4 py-3 text-sm font-black text-primary transition hover:bg-chip"
              >
                <PhoneIcon className="h-4 w-4" />
                {SITE.phone}
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-black text-white shadow-md transition hover:opacity-90"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
