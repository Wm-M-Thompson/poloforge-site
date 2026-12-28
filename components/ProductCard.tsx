import Link from 'next/link';
import type { Item } from '../lib/data';
import type { Dict } from '../lib/i18n/en';
import Price from './Price';

export default function ProductCard({ item, t }: { item: Item; t: Dict }) {
  return (
    <Link
      href={`/shop/item/${item.ListingId}`}
      className="block bg-panel border border-line rounded-2xl overflow-hidden hover:border-[#7a1518] transition-colors"
    >
      <div className="aspect-square bg-well flex items-center justify-center p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.ThumbnailUrl}
          alt={item.Title}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div className="p-3">
        <p className="text-sm text-body line-clamp-2" dir="auto">{item.Title}</p>
        <p className="mt-2 font-bold text-strong"><Price text={item.PriceText} t={t} /></p>
      </div>
    </Link>
  );
}
