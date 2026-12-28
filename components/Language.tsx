'use client';

import { createContext, useContext } from 'react';
import type { Dict } from '../lib/i18n/en';
import type { Lang } from '../lib/i18n/settings';

const LanguageContext = createContext<{ lang: Lang; t: Dict } | null>(null);

export function LanguageProvider({ lang, t, children }: { lang: Lang; t: Dict; children: React.ReactNode }) {
  return <LanguageContext value={{ lang, t }}>{children}</LanguageContext>;
}

// The site's words, for parts that run in the browser.
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage needs LanguageProvider');
  return value;
}
