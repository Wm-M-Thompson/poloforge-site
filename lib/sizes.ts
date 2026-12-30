const REGULAR = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL'];
const TALL = ['LT', 'XLT', '2XLT', '3XLT', '4XLT'];
const LONG = ['ML', 'LL', 'XLL', '2XLL', '3XLL'];

// "6X", "6XL" -> 6XL    "XL" -> XL    "XXL" -> 2XL
function tidy(size: string): string {
  const s = size.toUpperCase();
  const number = s.match(/^\d/)?.[0] ?? String(s.match(/X+/)?.[0].length ?? 1);
  return number === '1' ? 'XL' : `${number}XL`;
}

// Reads the sizes from an eBay title such as "... Polo Shirt XS-6XL, LT-4XLT New".
export function sizesFromTitle(title: string): string[] {
  const sizes: string[] = [];
  const regular = title.match(/\b(XS|S|M|L)\s*(?:-|to)\s*(\dXL?|X{1,2}L?)\b/i);
  if (regular) {
    const from = REGULAR.indexOf(regular[1].toUpperCase());
    const to = REGULAR.indexOf(tidy(regular[2]));
    if (to > from) sizes.push(...REGULAR.slice(from, to + 1));
  }
  const tall = title.match(/\bLT\s*(?:-|to)\s*(\dXLT)\b/i);
  if (tall) sizes.push(...TALL.slice(0, TALL.indexOf(tall[1].toUpperCase()) + 1));
  if (/\bML\s*-\s*3XLL\b/i.test(title)) sizes.push(...LONG);
  return sizes;
}

const SHIRT = /shirt|tee\b|hood|jacket|polo\b|tank/i;
const HAT_OR_MUG = /\b(mug|beanie|ball cap|snapback|snap back|adjustable|osfa|one size|flexfit|hat|cap)\b/i;

export interface SizeChoice {
  sizes: string[];
  // false: the listing doesn't name its sizes, so these are the usual ones for
  // this kind of item and the seller has to confirm.
  sure: boolean;
}

// sizeText is the "Size" line of the eBay listing, such as "Adjustable" or "Choice".
export function sizeChoice(title: string, sizeText = ''): SizeChoice {
  if (/last of stock/i.test(title) && /^(\d?X*[SML]|\dXL)$/i.test(sizeText)) return { sizes: [sizeText.toUpperCase()], sure: true };

  if (/\bXS, S\/M, L\/XL\b/i.test(title)) return { sizes: ['XS', 'S/M', 'L/XL'], sure: true };
  const listed = sizesFromTitle(title);
  // A title with only tall sizes has a typo in its regular ones, so let the shopper name another.
  if (listed.length > 0) return { sizes: listed, sure: listed[0] !== 'LT' };

  const hat = HAT_OR_MUG.test(title) && !SHIRT.test(title);
  if (hat) {
    if (!/choose size/i.test(title) && !/^choice$/i.test(sizeText)) return { sizes: [], sure: true };
    return { sizes: /flexfit/i.test(title) ? ['S/M', 'L/XL'] : ['S/M', 'M/L', 'L/XL'], sure: false };
  }
  return { sizes: /women|ladies/i.test(title) ? ['XS', 'S', 'M', 'L', 'XL', '2XL'] : ['S', 'M', 'L', 'XL', '2XL', '3XL'], sure: false };
}

// The last choice in the list when we can't be sure of the sizes.
export const OTHER_SIZE = 'Other';
