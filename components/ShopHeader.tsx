import Link from 'next/link';
import { getDict } from '../lib/i18n/server';
import CartLink from './CartLink';
import SiteControls from './SiteControls';

// Shown under the banner on every shop and information page.
export default async function ShopHeader() {
  const t = await getDict();
  return (
    <header className="bg-bar border-b border-line px-4 sm:px-6 py-3">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-x-3 gap-y-3">
        <Link href="/shop" className="me-auto text-lg font-bold text-strong">PoloForge</Link>
        <form action="/shop/search" role="search" className="order-last flex w-full gap-2 md:order-none md:w-auto">
          <input
            type="search"
            name="q"
            required
            maxLength={100}
            aria-label={t.searchShop}
            placeholder={t.searchHint}
            className="min-w-0 flex-1 md:w-64 lg:w-72 rounded-full border border-edge bg-panel px-4 py-2 text-sm text-strong placeholder:text-soft"
          />
          <button type="submit" className="rounded-full bg-[#7a1518] px-5 py-2 text-sm font-semibold text-white hover:bg-[#951b1f]">{t.search}</button>
        </form>
        <SiteControls />
        <CartLink />
      </div>
    </header>
  );
}
