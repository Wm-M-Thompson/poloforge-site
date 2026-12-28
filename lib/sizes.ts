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

const COMES_IN_SIZES = /choose size|shirt|polo\b/i;
const ONE_SIZE = /\b(mug|beanie|ball cap|snapback|snap back|adjustable|osfa|one size|flexfit|hat|cap)\b/i;

// sizes: the choices to show. ask: it comes in sizes, but the title doesn't list them.
export function sizeChoice(title: string): { sizes: string[]; ask: boolean } {
  const sizes = sizesFromTitle(title);
  if (sizes.length > 0) return { sizes, ask: false };
  return { sizes, ask: COMES_IN_SIZES.test(title) || !ONE_SIZE.test(title) };
}
