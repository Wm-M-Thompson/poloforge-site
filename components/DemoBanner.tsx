import { getDict } from '../lib/i18n/server';

// Shown at the top of every /shop page until payments are switched on.
export default async function DemoBanner() {
  const t = await getDict();
  return (
    <div role="note" className="sticky top-0 z-50 bg-amber-400 text-gray-900 text-center text-sm font-semibold px-4 py-2 border-b-2 border-amber-600">
      {t.banner}
    </div>
  );
}
