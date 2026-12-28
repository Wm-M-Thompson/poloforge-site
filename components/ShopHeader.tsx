import Link from 'next/link';

// Shown under the demo banner on every /shop page.
export default function ShopHeader() {
  return (
    <header className="bg-gray-950 border-b border-gray-800 px-6 py-3">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <Link href="/shop" className="text-lg font-bold text-white">PoloForge</Link>
        <form action="/shop/search" role="search" className="flex w-full sm:w-auto gap-2">
          <input
            type="search"
            name="q"
            required
            maxLength={100}
            aria-label="Search the shop"
            placeholder="Search, for example: toyota polo"
            className="min-w-0 flex-1 sm:w-72 rounded-full border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white placeholder:text-gray-500"
          />
          <button type="submit" className="rounded-full bg-[#7a1518] px-5 py-2 text-sm font-semibold text-white hover:bg-[#951b1f]">Search</button>
        </form>
      </div>
    </header>
  );
}
