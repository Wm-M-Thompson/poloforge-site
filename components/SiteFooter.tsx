import Link from 'next/link';
import { getDict } from '../lib/i18n/server';

const LINKS = [
  { href: '/shop', label: 'shop' },
  { href: '/shipping', label: 'shipping' },
  { href: '/returns', label: 'returns' },
  { href: '/contact', label: 'contact' },
  { href: '/feedback', label: 'feedback' },
  { href: '/privacy', label: 'privacy' },
  { href: '/terms', label: 'terms' },
] as const;

// Shown at the bottom of the shop and the information pages.
export default async function SiteFooter() {
  const t = await getDict();
  return (
    <footer className="bg-bar border-t border-line px-6 py-8 text-center">
      <nav aria-label={t.siteInfo} className="flex flex-wrap justify-center gap-x-6 gap-y-3">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="text-sm text-body hover:text-strong hover:underline">{t[l.label]}</Link>
        ))}
      </nav>
      <p className="mt-5 text-xs text-soft">
        &copy; {new Date().getFullYear()} PoloForge.com. {t.productOf}{' '}
        <a href="https://thompsonsoftware.tech" className="underline hover:text-strong">thompsonsoftware.tech</a>.
      </p>
    </footer>
  );
}
