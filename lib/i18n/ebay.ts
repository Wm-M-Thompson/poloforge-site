import type { Dict } from './en';
import { fill } from './settings';

// Puts the short phrases that eBay repeats on every listing into the shopper's
// language. Anything it doesn't know is shown as eBay wrote it.
export function ebayPhrase(text: string, t: Dict): string {
  const known: Record<string, string> = {
    'New without tags': t.newWithoutTags,
    'New with tags': t.newWithTags,
    New: t.isNew,
    'Seller does not accept returns.': t.noReturns,
    '30 days returns. Seller pays for return shipping.': t.returns30,
  };
  return known[text] ?? text;
}

// "More than 10 available | 90 sold"
export function stockPhrase(text: string, t: Dict): string {
  return text
    .split('|')
    .map((part) => {
      const phrase = part.trim();
      const n = phrase.match(/[\d,]+/)?.[0] ?? '';
      if (/^More than [\d,]+ available$/.test(phrase)) return fill(t.moreThan, { n });
      if (/^[\d,]+ available$/.test(phrase)) return fill(t.available, { n });
      if (/^[\d,]+ sold$/.test(phrase)) return fill(t.sold, { n });
      return phrase;
    })
    .join(' | ');
}

// "US $3.99 Standard Shipping."
export function shippingPhrase(text: string, t: Dict): string {
  return text.replace(/^Free\b/, t.free).replace('Standard Shipping', t.standardShipping);
}
