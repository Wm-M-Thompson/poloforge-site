import type { Metadata } from 'next';
import Link from 'next/link';
import ShopResults from '../../../components/ShopResults';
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
  const query = readQuery(await searchParams);

  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <Link href="/shop" className="text-sm text-gray-500 hover:text-white">
          &larr; All departments
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-white">
          {query.q ? <>Results for &ldquo;{query.q}&rdquo;</> : 'Search'}
        </h1>
        {query.q ? (
          <ShopResults items={matchTitle(getAllItems(), query.q)} path="/shop/search" query={query} />
        ) : (
          <p className="mt-4 text-gray-300">Type what you are looking for in the search box above.</p>
        )}
      </div>
    </main>
  );
}
