import Link from 'next/link';
import ProductCard from './ProductCard';
import type { Item } from '../lib/data';
import { PAGE_SIZE, PRICE_RANGES, SORTS, runQuery, shopUrl, type ShopQuery } from '../lib/shop-query';

const pill = 'px-3 py-1.5 rounded-full border text-sm transition-colors';
const pillOn = `${pill} border-[#c73a3f] bg-[#7a1518] text-white`;
const pillOff = `${pill} border-gray-700 bg-gray-800 text-gray-200 hover:border-[#7a1518] hover:text-white`;
const button = 'px-5 py-2 rounded-full border border-gray-700 bg-gray-800 text-sm text-gray-200 hover:border-[#7a1518] hover:text-white';

// The price and sort choices, the item grid, and the Previous / Next links.
export default function ShopResults({ items, path, query }: { items: Item[]; path: string; query: ShopQuery }) {
  const result = runQuery(items, query);
  const from = (result.page - 1) * PAGE_SIZE + 1;
  const to = from + result.items.length - 1;

  return (
    <>
      <nav aria-label="Price" className="mt-6 flex flex-wrap items-center gap-2">
        <span className="w-12 text-sm text-gray-500">Price</span>
        {PRICE_RANGES.map((r) => (
          <Link key={r.value} href={shopUrl(path, query, { price: r.value })} aria-current={r.value === query.price ? 'true' : undefined} className={r.value === query.price ? pillOn : pillOff}>
            {r.label}
          </Link>
        ))}
      </nav>
      <nav aria-label="Sort" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="w-12 text-sm text-gray-500">Sort</span>
        {SORTS.map((s) => (
          <Link key={s.value} href={shopUrl(path, query, { sort: s.value })} aria-current={s.value === query.sort ? 'true' : undefined} className={s.value === query.sort ? pillOn : pillOff}>
            {s.label}
          </Link>
        ))}
      </nav>

      {result.total === 0 ? (
        <p className="mt-10 text-gray-300">
          No items match.{' '}
          <Link href="/shop" className="underline hover:text-white">See all departments</Link>
        </p>
      ) : (
        <p className="mt-6 text-sm text-gray-400">
          Showing {from.toLocaleString()} to {to.toLocaleString()} of {result.total.toLocaleString()}
        </p>
      )}

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {result.items.map((item) => (
          <ProductCard key={item.ListingId} item={item} />
        ))}
      </div>

      {result.totalPages > 1 && (
        <nav aria-label="Pages" className="mt-10 flex items-center justify-center gap-4">
          {result.page > 1 && (
            <Link href={shopUrl(path, query, { page: result.page - 1 })} className={button}>&larr; Previous</Link>
          )}
          <span className="text-sm text-gray-400">Page {result.page} of {result.totalPages}</span>
          {result.page < result.totalPages && (
            <Link href={shopUrl(path, query, { page: result.page + 1 })} className={button}>Next &rarr;</Link>
          )}
        </nav>
      )}
    </>
  );
}
