import type { Metadata } from 'next';
import Link from 'next/link';
import ShopResults from '../../../components/ShopResults';
import { getDict } from '../../../lib/i18n/server';
import { fill } from '../../../lib/i18n/settings';
import { getAllItems } from '../../../lib/data';
import { matchTitle, readQuery, type SearchParams } from '../../../lib/shop-query';

type Props = { searchParams: Promise<SearchParams> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = readQuery(await searchParams);
  return {
    title: q ? `Search: ${q} | PoloForge` : 'Search | PoloForge',
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const t = await getDict();
  const query = readQuery(await searchParams);

  return (
    <main className="min-h-screen bg-page text-strong px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <Link href="/shop" className="text-sm text-soft hover:text-strong">
          <span className="arrow">&larr;</span> {t.allDepartments}
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-strong">
          {query.q ? fill(t.resultsFor, { q: query.q }) : t.search}
        </h1>
        {query.q ? (
          <ShopResults items={matchTitle(getAllItems(), query.q)} path="/shop/search" query={query} />
        ) : (
          <p className="mt-4 text-body">{t.searchHelp}</p>
        )}
      </div>
    </main>
  );
}
