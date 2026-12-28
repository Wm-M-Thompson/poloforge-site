import { cookies, headers } from 'next/headers';
import { LANG_COOKIE, THEME_COOKIE, isLang, type Lang, type Theme } from './settings';
import type { Dict } from './en';
import en from './en';
import es from './es';
import it from './it';
import fr from './fr';
import hi from './hi';
import ar from './ar';

const DICTS: Record<Lang, Dict> = { en, es, it, fr, hi, ar };

// The language the shopper picked, or the first one their browser asks for that we have.
export async function getLang(): Promise<Lang> {
  const picked = (await cookies()).get(LANG_COOKIE)?.value;
  if (isLang(picked)) return picked;
  const wanted = ((await headers()).get('accept-language') ?? '').split(',').map((l) => l.trim().slice(0, 2).toLowerCase());
  return wanted.find(isLang) ?? 'en';
}

export async function getDict(): Promise<Dict> {
  return DICTS[await getLang()];
}

export async function getTheme(): Promise<Theme> {
  return (await cookies()).get(THEME_COOKIE)?.value === 'light' ? 'light' : 'dark';
}
