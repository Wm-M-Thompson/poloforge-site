import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ShopResults from '../../../components/ShopResults';
import { getCategoryBySlug, getItemsByCategorySlug } from '../../../lib/data';
import { readQuery, type SearchParams } from '../../../lib/shop-query';

type Props = {
  params: Promise<{ category: string }>;
  searchParams: Promise<SearchParams>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  const items = getItemsByCategorySlug(slug);
  const title = `${category.label} | PoloForge`;
  const description = `Browse ${items.length.toLocaleString()} items in ${category.label} at PoloForge.`;
  return {
    title,
    description,
    openGraph: { title, description, images: items[0] ? [items[0].FullImageUrl || items[0].ThumbnailUrl] : [] },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const query = { ...readQuery(await searchParams), q: '' };
  const items = getItemsByCategorySlug(categorySlug);

  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <Link href="/shop" className="text-sm text-gray-500 hover:text-white">
          &larr; All departments
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-white">{category.label}</h1>
        <p className="mt-1 text-gray-400">{items.length.toLocaleString()} items</p>
        <ShopResults items={items} path={`/shop/${categorySlug}`} query={query} />
      </div>
    </main>
  );
}
