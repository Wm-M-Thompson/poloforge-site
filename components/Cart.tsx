'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { MAX_QTY, clearCart, setQty, useCart } from '../lib/cart';
import { errorText, fill } from '../lib/i18n/settings';
import { OTHER_SIZE } from '../lib/sizes';
import { useLanguage } from './Language';
import Price from './Price';
import { highPrice, lowPrice, money } from '../lib/shop-query';

const field = 'mt-1 w-full rounded-lg border-2 border-gray-300 bg-white px-4 py-3 font-normal text-gray-900';
const step = 'h-9 w-9 rounded-lg border border-edge text-lg font-bold hover:border-strong disabled:opacity-40';
const button = 'rounded-full bg-[#7a1518] px-6 py-3 font-semibold text-white hover:bg-[#951b1f]';

export default function Cart() {
  const { t } = useLanguage();
  const lines = useCart();
  const [status, setStatus] = useState<'idle' | 'sending'>('idle');
  const [error, setError] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  const low = lines.reduce((n, l) => n + lowPrice(l.priceText) * l.qty, 0);
  const high = lines.reduce((n, l) => n + highPrice(l.priceText) * l.qty, 0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setError('');
    setStatus('sending');
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, lines: lines.map(({ id, size, picture, qty }) => ({ id, size, picture, qty })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        clearCart();
        setOrderNumber(data.orderNumber);
      } else {
        setError(errorText(data.error, t));
      }
    } catch {
      setError(t.errorNetwork);
    }
    setStatus('idle');
  }

  if (orderNumber) {
    return (
      <div role="status" className="mt-8 max-w-2xl rounded-xl border border-line bg-panel p-8">
        <h2 className="text-2xl font-bold text-strong">{t.orderReceived}</h2>
        <p className="mt-4 text-lg">{t.orderNumber} <strong dir="ltr" className="text-strong">{orderNumber}</strong></p>
        <p className="mt-2">{t.orderNext}</p>
        <Link href="/shop" className={`mt-6 inline-block ${button}`}>{t.continueShopping}</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mt-6">
        <p className="text-lg">{t.cartEmpty}</p>
        <Link href="/shop" className={`mt-6 inline-block ${button}`}>{t.browse}</Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <ul className="divide-y divide-line">
        {lines.map((line) => (
          <li key={`${line.id} ${line.size} ${line.picture}`} className="flex gap-4 py-5 first:pt-0">
            <Link href={`/shop/item/${line.id}`} className="h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-white p-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={line.image} alt="" className="h-full w-full object-contain" />
            </Link>
            <div className="min-w-0 flex-1">
              <Link href={`/shop/item/${line.id}`} className="font-semibold leading-snug text-strong hover:underline" dir="auto">{line.title}</Link>
              {line.size && <p className="mt-1">{t.size}: {line.size === OTHER_SIZE ? t.otherSize : line.size}</p>}
              {line.picture && <p className="mt-1">{t.color}: {fill(t.asPicture, { n: line.picture })}</p>}
              <p className="mt-1 font-bold text-strong"><Price text={line.priceText} t={t} /></p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button type="button" className={step} aria-label={t.oneLess} onClick={() => setQty(line, line.qty - 1)}>&minus;</button>
                <span aria-label={t.quantity} className="w-6 text-center text-lg font-bold">{line.qty}</span>
                <button type="button" className={step} aria-label={t.oneMore} disabled={line.qty >= MAX_QTY} onClick={() => setQty(line, line.qty + 1)}>+</button>
                <button type="button" className="ms-2 text-sm underline hover:text-strong" onClick={() => setQty(line, 0)}>{t.remove}</button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} noValidate className="self-start rounded-xl border border-line bg-panel p-6">
        <p className="text-sm text-soft">{t.itemsTotal}</p>
        <p className="text-2xl font-bold text-strong"><Price text={high > low ? `${money(low)} to ${money(high)}` : money(low)} t={t} /></p>
        <p className="mt-2 text-sm">{high > low && `${t.priceVaries} `}{t.shippingExtra}</p>
        <div className="mt-6 flex flex-col gap-4">
          <label className="text-sm font-semibold text-strong">{t.yourName}<input name="name" autoComplete="name" maxLength={100} className={field} /></label>
          <label className="text-sm font-semibold text-strong">{t.yourEmail}<input name="email" type="email" autoComplete="email" maxLength={254} className={field} /></label>
          <label className="text-sm font-semibold text-strong">{t.address}<textarea name="address" autoComplete="street-address" rows={3} maxLength={500} className={field} /></label>
          <label className="text-sm font-semibold text-strong">{t.note}<textarea name="note" rows={3} maxLength={2000} className={field} /></label>
          <div aria-hidden="true" className="hidden"><input name="website" tabIndex={-1} autoComplete="off" /></div>
          {error && <p role="alert" className="font-semibold text-alert">{error}</p>}
          <button type="submit" disabled={status === 'sending'} className="rounded-full bg-[#7a1518] px-6 py-3 font-bold text-white hover:bg-[#951b1f] disabled:opacity-60">
            {status === 'sending' ? t.sending : t.sendOrder}
          </button>
          <p className="text-sm">{t.notCharged}</p>
        </div>
      </form>
    </div>
  );
}
