'use client';

import Link from 'next/link';
import { useCart } from '../lib/cart';
import { useLanguage } from './Language';

export default function CartLink() {
  const { t } = useLanguage();
  const count = useCart().reduce((n, l) => n + l.qty, 0);
  return (
    <Link href="/cart" className="shrink-0 rounded-full border border-edge px-4 py-2 text-sm font-semibold text-strong hover:border-strong">
      {t.cart}{count > 0 && ` (${count})`}
    </Link>
  );
}
