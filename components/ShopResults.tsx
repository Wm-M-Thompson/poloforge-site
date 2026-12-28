import Link from 'next/link';
import ProductCard from './ProductCard';
import type { Item } from '../lib/data';
import { getDict } from '../lib/i18n/server';
import { fill } from '../lib/i18n/settings';
import { PAGE_SIZE, PRICE_RANGES, SORTS, runQuery, shopUrl, type ShopQuery } from '../lib/shop-query';

const pill = 'px-3 py-1.5 rounded-full border text-sm transition-colors';
const pillOn = `${pill} border-[#c73a3f] bg-[#7a1518] text-white`;
const pillOff = `${pill} border-line bg-panel text-body hover:border-[#7a1518] hover:text-strong`;
const button = 'px-5 py-2 rounded-full border border-line bg-panel text-sm text-body hover:border-[#7a1518] hover:text-strong';

// The price and sort choices, the item grid, and the Previous / Next links.
export default async function ShopResults({ items, path, query }: { items: Item[]; path: string; query: ShopQuery }) {
  const t = await getDict();
  const result = runQuery(items, query);
  const from = (result.page - 1) * PAGE_SIZE + 1;
  const to = from + result.items.length - 1;

  return (
    <>
      <nav aria-label={t.price} className="mt-6 flex flex-wrap items-center gap-2">
        <span className="min-w-12 text-sm text-soft">{t.price}</span>
        {PRICE_RANGES.map((r) => (
          <Link key={r.value} href={shopUrl(path, query, { price: r.value })} aria-current={r.value === query.price ? 'true' : undefined} className={r.value === query.price ? pillOn : pillOff}>
            {r.label(t)}
          </Link>
        ))}
      </nav>
      <nav aria-label={t.sort} className="mt-3 flex flex-wrap items-center gap-2">
        <span className="min-w-12 text-sm text-soft">{t.sort}</span>
        {SORTS.map((s) => (
          <Link key={s.value} href={shopUrl(path, query, { sort: s.value })} aria-current={s.value === query.sort ? 'true' : undefined} className={s.value === query.sort ? pillOn : pillOff}>
            {t[s.label]}
          </Link>
        ))}
      </nav>

      {result.total === 0 ? (
        <p className="mt-10 text-body">
          {t.noMatch}{' '}
          <Link href="/shop" className="underline hover:text-strong">{t.seeAll}</Link>
        </p>
      ) : (
        <p className="mt-6 text-sm text-soft">
          {fill(t.showing, { from: from.toLocaleString('en-US'), to: to.toLocaleString('en-US'), n: result.total.toLocaleString('en-US') })}
        </p>
      )}

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {result.items.map((item) => (
          <ProductCard key={item.ListingId} item={item} t={t} />
        ))}
      </div>

      {result.totalPages > 1 && (
        <nav aria-label={fill(t.page, { n: result.page, total: result.totalPages })} className="mt-10 flex items-center justify-center gap-4">
          {result.page > 1 && (
            <Link href={shopUrl(path, query, { page: result.page - 1 })} className={button}><span className="arrow">&larr;</span> {t.previous}</Link>
          )}
          <span className="text-sm text-soft">{fill(t.page, { n: result.page, total: result.totalPages })}</span>
          {result.page < result.totalPages && (
            <Link href={shopUrl(path, query, { page: result.page + 1 })} className={button}>{t.next} <span className="arrow">&rarr;</span></Link>
          )}
        </nav>
      )}
    </>
  );
}
