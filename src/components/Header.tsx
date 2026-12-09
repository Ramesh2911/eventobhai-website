import Link from 'next/link';
import Image from 'next/image';
import { SITE } from '@/lib/site';
import { PhoneIcon } from '@/components/icons';
import MobileNav from '@/components/MobileNav';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },
  { href: '/categories', label: 'Categories' },
  { href: '/products', label: 'Product' },
  { href: '/contact-us', label: 'Contact' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur">
      <div className="container-eb flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="EventoBhai home">
          <Image
            src="/eventoBhai.jpeg"
            alt="EventoBhai"
            width={96}
            height={48}
            priority
            className="h-9 w-auto max-w-[130px] rounded-lg object-contain shadow-sm sm:h-10 sm:max-w-[160px]"
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm font-semibold text-muted transition hover:text-primary"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${SITE.phone.replace(/\s/g, '')}`}
            className="hidden items-center gap-1.5 text-sm font-bold text-primary transition hover:text-accent lg:flex"
          >
            <PhoneIcon className="h-4 w-4" />
            {SITE.phone}
          </a>
          <Link href="/products" className="btn-accent !px-3 !py-2 sm:!px-4">
            <span className="hidden sm:inline">Shop Now</span>
            <span className="sm:hidden">Shop</span>
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

export default Header;
