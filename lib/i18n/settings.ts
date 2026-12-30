import type { Dict } from './en';

// The languages offered, each with its name in that language.
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
  { code: 'fr', name: 'Français' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ar', name: 'العربية' },
] as const;

export type Lang = (typeof LANGUAGES)[number]['code'];
export type Theme = 'dark' | 'light';

export const LANG_COOKIE = 'poloforge-lang';
export const THEME_COOKIE = 'poloforge-theme';

export function isLang(value: string | undefined): value is Lang {
  return LANGUAGES.some((l) => l.code === value);
}

// fill('Page {n} of {total}', { n: 1, total: 5 }) -> Page 1 of 5
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (all, key) => (key in values ? String(values[key]) : all));
}

// "$29.99 to $36.99" with the word for "to" in the shopper's language.
export function priceRange(priceText: string, t: Dict): string {
  return priceText.replace(' to ', ` ${t.to} `);
}

// The site's forms answer with one of these codes when something is wrong.
export function errorText(code: unknown, t: Dict): string {
  const texts: Record<string, string> = {
    name: t.errorName,
    email: t.errorEmail,
    address: t.errorAddress,
    message: t.errorMessage,
    cart: t.errorCart,
    busy: t.errorBusy,
  };
  return texts[String(code)] ?? t.errorServer;
}
