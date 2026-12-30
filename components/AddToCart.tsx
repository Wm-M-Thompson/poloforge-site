'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { MAX_LINES, addToCart } from '../lib/cart';
import { fill } from '../lib/i18n/settings';
import { OTHER_SIZE, type SizeChoice } from '../lib/sizes';
import { useLanguage } from './Language';
import { usePicture } from './PictureChoice';

type Props = {
  item: { id: string; title: string; priceText: string };
  images: string[];
  choice: SizeChoice;
};

// eBay keeps the same photo in several sizes; the small one is enough here.
const small = (url: string) => url.replace(/\/s-l\d+\./, '/s-l300.');

export default function AddToCart({ item, images, choice }: Props) {
  const { t } = useLanguage();
  const { current } = usePicture();
  const { sizes, sure } = choice;
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : '');
  const [error, setError] = useState('');
  // What was last put in the cart, so the message goes away when the choice changes.
  const [added, setAdded] = useState('');
  const picked = `${size} ${current}`;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setAdded('');
    if (sizes.length > 0 && !size) {
      setError(t.pickSize);
      return;
    }
    const picture = images.length > 1 ? current + 1 : undefined;
    if (!addToCart({ ...item, image: small(images[current]), size, picture })) {
      setError(fill(t.cartFull, { n: MAX_LINES }));
      return;
    }
    setError('');
    setAdded(picked);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-sm">
      {images.length > 1 && (
        <div className="mb-5">
          <p className="text-sm font-semibold text-strong">{t.color}</p>
          <div className="mt-2 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={small(images[current])} alt="" className="h-16 w-16 shrink-0 rounded-lg border border-edge bg-white object-contain p-1" />
            <p className="text-sm text-body" aria-live="polite">
              <span className="block font-semibold text-strong">{fill(t.asPicture, { n: current + 1 })}</span>
              {t.changeColor}
            </p>
          </div>
        </div>
      )}
      {sizes.length > 0 && (
        <label className="block text-sm font-semibold text-strong">
          {t.size}
          <select
            value={size}
            onChange={(e) => {
              setSize(e.target.value);
              setError('');
            }}
            aria-invalid={error ? true : undefined}
            className="mt-2 block h-12 w-full rounded-lg border border-edge bg-panel px-4 text-base font-normal text-strong hover:border-strong"
          >
            {sizes.length > 1 && <option value="">{t.chooseSize}</option>}
            {sizes.map((s) => <option key={s} value={s}>{s}</option>)}
            {!sure && <option value={OTHER_SIZE}>{t.otherSize}</option>}
          </select>
        </label>
      )}
      {!sure && <p className="mt-2 text-sm text-soft">{t.sizeCheck}</p>}
      <button type="submit" className="mt-5 w-full rounded-full bg-[#7a1518] px-8 py-3 font-bold text-white hover:bg-[#951b1f]">{t.addToCart}</button>
      {error && <p role="alert" className="mt-3 font-semibold text-alert">{error}</p>}
      {added === picked && (
        <p role="status" className="mt-4 rounded-lg border border-green-600 bg-good-panel px-4 py-3 font-semibold text-good">
          {t.added} <Link href="/cart" className="underline underline-offset-4">{t.goToCart}</Link>
        </p>
      )}
    </form>
  );
}
