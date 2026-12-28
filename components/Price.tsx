import type { Dict } from '../lib/i18n/en';
import { priceRange } from '../lib/i18n/settings';

// Prices always read from left to right, also in Arabic.
export default function Price({ text, t }: { text: string; t: Dict }) {
  return <bdi dir="ltr">{priceRange(text, t)}</bdi>;
}
