import Link from 'next/link';
import { BasketIcon, ArrowLeftIcon } from '@/components/icons';

export default function NotFound() {
  return (
    <div className="container-eb flex flex-col items-center py-24 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-chip text-primary">
        <BasketIcon className="h-14 w-14" />
      </div>
      <h1 className="mt-6 text-4xl font-black text-ink">404 — Page not found</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeftIcon className="h-4 w-4" />
          Back to Home
        </Link>
        <Link href="/products" className="btn-outline">
          Browse Products
        </Link>
      </div>
    </div>
  );
}
