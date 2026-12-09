import Link from 'next/link';
import Image from 'next/image';
import { LeafIcon, ArrowRightIcon, StarIcon } from '@/components/icons';

interface Props {
  product: {
    id: number;
    name: string;
    slug: string;
    price: number;
    mrp?: number | null;
    image?: string | null;
    unit: string;
    category_name?: string;
    rating_avg?: number;
    rating_count?: number;
  };
}

export function ProductCard({ product }: Props) {
  const off =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="card lift-hover group flex h-full flex-col !p-0 !shadow-sm hover:!shadow-xl"
      itemScope
      itemType="https://schema.org/Product"
    >
      <div className="relative mb-0 overflow-hidden rounded-t-2xl bg-chip">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={300}
            className="h-44 w-full object-cover transition duration-500 group-hover:scale-110"
            itemProp="image"
          />
        ) : (
          <div className="flex h-44 w-full items-center justify-center transition duration-500 group-hover:scale-110">
            <LeafIcon className="h-14 w-14 text-primary/60" />
          </div>
        )}
        {/* gradient veil on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
        {off > 0 ? (
          <span className="absolute left-3 top-3 rounded-lg bg-accent px-2.5 py-1 text-xs font-black text-white shadow-md transition group-hover:-translate-y-0.5">
            {off}% OFF
          </span>
        ) : null}
        <span className="absolute -bottom-8 left-0 right-0 flex justify-center transition-all duration-300 group-hover:bottom-3">
          <span className="rounded-full bg-white/95 px-4 py-1.5 text-[11px] font-black text-primary shadow-lg backdrop-blur">
            Quick View
          </span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        {product.category_name ? (
          <span className="text-[11px] font-black uppercase tracking-wider text-accent">
            {product.category_name}
          </span>
        ) : null}
        <h3
          className="mt-1 text-sm font-bold leading-snug text-ink transition group-hover:text-primary"
          itemProp="name"
        >
          {product.name}
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-black text-primary transition group-hover:text-accent" itemProp="price">
            ₹{product.price}
            <span className="text-xs font-semibold text-muted">/{product.unit}</span>
          </span>
          {product.mrp && product.mrp > product.price ? (
            <span className="text-xs font-semibold text-muted line-through">₹{product.mrp}</span>
          ) : null}
        </div>
        {product.rating_avg ? (
          <div className="mt-1 flex items-center gap-1 text-xs font-bold text-accent">
            <StarIcon className="h-3.5 w-3.5" />
            {Number(product.rating_avg).toFixed(1)}{' '}
            <span className="font-medium text-muted">({product.rating_count})</span>
          </div>
        ) : null}
        <span className="mt-auto pt-3 inline-flex items-center justify-center gap-1 rounded-xl border-2 border-primary/20 bg-chip py-2.5 text-xs font-black text-primary transition duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
          View Details <ArrowRightIcon className="arrow-slide h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export default ProductCard;
