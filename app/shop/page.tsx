import Link from 'next/link';
import ProductCard from '../../components/ProductCard';
import { getDict } from '../../lib/i18n/server';
import { fill } from '../../lib/i18n/settings';
import { getAllItems, getCategoryCounts } from '../../lib/data';

export default async function ShopPage() {
  const t = await getDict();
  const items = getAllItems();
  const categories = getCategoryCounts();
  const featured = items.slice(0, 12);

  return (
    <main className="min-h-screen bg-page text-strong px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-strong tracking-tight">
          {t.catalog}
        </h1>
        <p className="mt-2 text-soft">{fill(t.ready, { n: items.length.toLocaleString('en-US') })}</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/shop/${c.slug}`}
              className="px-4 py-2 rounded-full border border-line bg-panel text-sm text-body hover:border-[#7a1518] hover:text-strong transition-colors"
            >
              {t.categories[c.slug] ?? c.label} <span className="text-soft">({c.count})</span>
            </Link>
          ))}
        </div>

        <h2 className="mt-10 text-xl font-semibold text-strong">{t.featured}</h2>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((item) => (
            <ProductCard key={item.ListingId} item={item} t={t} />
          ))}
        </div>
      </div>
    </main>
  );
}
