import type { Metadata } from 'next';
import { getDict } from '../../../lib/i18n/server';
import Cart from '../../../components/Cart';

export const metadata: Metadata = { title: 'Your cart | PoloForge' };

export default async function CartPage() {
  const t = await getDict();
  return (
    <main className="flex-1 bg-page px-6 py-10 text-body">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-strong">{t.yourCart}</h1>
        <Cart />
      </div>
    </main>
  );
}
