'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { LANGUAGES, LANG_COOKIE, THEME_COOKIE } from '../lib/i18n/settings';
import { useLanguage } from './Language';

function remember(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
}

function switchTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  remember(THEME_COOKIE, next);
}

const icon = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': true } as const;

// The language list and the dark / light button.
export default function SiteControls() {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const [changing, startChange] = useTransition();
  const button = 'h-10 w-10 shrink-0 items-center justify-center rounded-full border border-edge text-strong hover:border-strong';

  return (
    <div className="flex items-center gap-2">
      <select
        aria-label={t.language}
        value={lang}
        disabled={changing}
        onChange={(e) => {
          remember(LANG_COOKIE, e.target.value);
          startChange(() => router.refresh());
        }}
        className="h-10 rounded-full border border-edge bg-panel px-3 text-sm font-semibold text-strong hover:border-strong"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>
        ))}
      </select>
      {/* Only one of these shows at a time (see .when-dark and .when-light in globals.css). */}
      <button type="button" onClick={switchTheme} aria-label={t.useLight} title={t.useLight} className={`when-dark ${button}`}>
        <svg {...icon}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      </button>
      <button type="button" onClick={switchTheme} aria-label={t.useDark} title={t.useDark} className={`when-light ${button}`}>
        <svg {...icon}><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
