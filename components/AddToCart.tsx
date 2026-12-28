'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { fill } from '../lib/i18n/settings';
import { useLanguage } from './Language';
import { MAX_LINES, addToCart } from '../lib/cart';

type Props = {
  item: { id: string; title: string; image: string; priceText: string };
  sizes: string[];
  ask: boolean;
};

export default function AddToCart({ item, sizes, ask }: Props) {
  const { t } = useLanguage();
  const [size, setSize] = useState('');
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setAdded(false);
    if ((sizes.length > 0 || ask) && !size.trim()) {
      setError(ask ? t.typeSize : t.pickSize);
      return;
    }
    if (!addToCart({ ...item, size: size.trim() })) {
      setError(fill(t.cartFull, { n: MAX_LINES }));
      return;
    }
    setError('');
    setAdded(true);
  }

  function choose(value: string) {
    setSize(value);
    setError('');
    setAdded(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6">
      {sizes.length > 0 && (
        <fieldset>
          <legend className="text-sm font-semibold text-strong">{t.size}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <label key={s} className="cursor-pointer">
                <input type="radio" name="size" value={s} checked={size === s} onChange={() => choose(s)} className="peer sr-only" />
                <span className="block min-w-12 rounded-lg border border-edge bg-panel px-3 py-2 text-center text-sm font-semibold text-strong hover:border-strong peer-checked:border-strong peer-checked:bg-strong peer-checked:text-page peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-strong">{s}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {ask && (
        <label className="block text-sm font-semibold text-strong">
          {t.size}
          <input value={size} onChange={(e) => choose(e.target.value)} maxLength={20} placeholder={t.sizeHint} className="mt-2 block w-48 rounded-lg border-2 border-gray-300 bg-white px-4 py-2 text-base font-normal text-gray-900 placeholder:text-gray-500" />
        </label>
      )}
      <button type="submit" className="mt-5 w-full max-w-sm rounded-full bg-[#7a1518] px-8 py-3 font-bold text-white hover:bg-[#951b1f]">{t.addToCart}</button>
      {error && <p role="alert" className="mt-3 font-semibold text-alert">{error}</p>}
      {added && (
        <p role="status" className="mt-4 max-w-sm rounded-lg border border-green-600 bg-good-panel px-4 py-3 font-semibold text-good">
          {t.added} <Link href="/cart" className="underline underline-offset-4">{t.goToCart}</Link>
        </p>
      )}
    </form>
  );
}
