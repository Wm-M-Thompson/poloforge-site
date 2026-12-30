'use client';

import { useSyncExternalStore } from 'react';

export interface CartLine {
  id: string;
  title: string;
  image: string;
  priceText: string;
  size: string;
  // Which picture of the item shows the color the shopper wants (1 is the first).
  picture?: number;
  qty: number;
}

type LineKey = Pick<CartLine, 'id' | 'size' | 'picture'>;

export const MAX_QTY = 10;
export const MAX_LINES = 40;
const KEY = 'poloforge-cart';
const EMPTY: CartLine[] = [];

let lines: CartLine[] | null = null;
const listeners = new Set<() => void>();

function load(): CartLine[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((l) => typeof l?.id === 'string' && l.qty > 0) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function current(): CartLine[] {
  lines ??= load();
  return lines;
}

function save(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // The browser won't keep it, but the cart still works until the page is closed.
  }
  listeners.forEach((tell) => tell());
}

function subscribe(tell: () => void) {
  // Another tab changed the cart.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    lines = null;
    tell();
  };
  listeners.add(tell);
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(tell);
    window.removeEventListener('storage', onStorage);
  };
}

export function useCart(): CartLine[] {
  return useSyncExternalStore(subscribe, current, () => EMPTY);
}

const same = (a: CartLine, b: LineKey) => a.id === b.id && a.size === b.size && a.picture === b.picture;

export function addToCart(line: Omit<CartLine, 'qty'>): boolean {
  const cart = current();
  if (cart.some((l) => same(l, line))) {
    save(cart.map((l) => (same(l, line) ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l)));
    return true;
  }
  if (cart.length >= MAX_LINES) return false;
  save([...cart, { ...line, qty: 1 }]);
  return true;
}

export function setQty(line: LineKey, qty: number) {
  save(qty < 1 ? current().filter((l) => !same(l, line)) : current().map((l) => (same(l, line) ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)));
}

export function clearCart() {
  save([]);
}
