// Sorting, price filters, search and paging for the shop pages.
// Everything is read from the page address, for example
//   /shop/men?sort=price-low&price=20-25&page=2
import type { Item } from './data';

export const PAGE_SIZE = 48;

export const SORTS = [
  { value: '', label: 'Featured' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
];

// min is included, max is not, so no price can fall between two ranges.
export const PRICE_RANGES = [
  { value: '', label: 'Any price', min: 0, max: Infinity },
  { value: 'under-20', label: 'Under $20', min: 0, max: 20 },
  { value: '20-25', label: '$20 to $25', min: 20, max: 25 },
  { value: '25-30', label: '$25 to $30', min: 25, max: 30 },
  { value: '30-40', label: '$30 to $40', min: 30, max: 40 },
  { value: '40-up', label: '$40 and up', min: 40, max: Infinity },
];

export type SearchParams = Record<string, string | string[] | undefined>;

export interface ShopQuery {
  q: string;
  sort: string;
  price: string;
  page: number;
}

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? '';
}

export function readQuery(params: SearchParams): ShopQuery {
  const sort = first(params.sort);
  const price = first(params.price);
  const page = Number.parseInt(first(params.page), 10);
  return {
    q: first(params.q).trim().slice(0, 100),
    sort: SORTS.some((s) => s.value === sort) ? sort : '',
    price: PRICE_RANGES.some((r) => r.value === price) ? price : '',
    page: page > 0 ? page : 1,
  };
}

// "$29.99 to $36.99" counts as 29.99, the lowest price of the item.
export function lowPrice(priceText: string): number {
  const match = priceText.replace(/,/g, '').match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

// Lower case words, split at spaces and punctuation: "T-Shirt" -> t, shirt
function toWords(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

// Every search word must start a word in the title, in any order. So "red"
// finds "Red Polo" but not "Embroidered", and "hats" also finds "Hat".
export function matchTitle(items: Item[], q: string): Item[] {
  const wanted = toWords(q.replace(/tshirt/gi, 't-shirt')).map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w));
  if (wanted.length === 0) return [];
  return items.filter((item) => {
    const title = toWords(item.Title);
    return wanted.every((w) => title.some((t) => t.startsWith(w)));
  });
}

export function runQuery(items: Item[], query: ShopQuery) {
  const range = PRICE_RANGES.find((r) => r.value === query.price) ?? PRICE_RANGES[0];
  const found = items.filter((item) => {
    const price = lowPrice(item.PriceText);
    return price >= range.min && price < range.max;
  });

  if (query.sort === 'price-low') {
    found.sort((a, b) => lowPrice(a.PriceText) - lowPrice(b.PriceText));
  } else if (query.sort === 'price-high') {
    found.sort((a, b) => lowPrice(b.PriceText) - lowPrice(a.PriceText));
  }

  const totalPages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(query.page, totalPages);
  const start = (page - 1) * PAGE_SIZE;
  return { items: found.slice(start, start + PAGE_SIZE), total: found.length, page, totalPages };
}

// Builds a link that keeps the current choices. Changing anything except the
// page goes back to page 1.
export function shopUrl(path: string, query: ShopQuery, change: Partial<ShopQuery>): string {
  const next = { ...query, page: 1, ...change };
  const params = new URLSearchParams();
  if (next.q) params.set('q', next.q);
  if (next.sort) params.set('sort', next.sort);
  if (next.price) params.set('price', next.price);
  if (next.page > 1) params.set('page', String(next.page));
  const text = params.toString();
  return text ? `${path}?${text}` : path;
}
