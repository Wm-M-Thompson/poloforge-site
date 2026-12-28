import { getDict } from '../lib/i18n/server';

// The shared look of the Shipping, Returns, Privacy, Terms and Contact pages.
export default async function InfoPage({ title, updated, english, children }: { title: string; updated?: boolean; english?: boolean; children: React.ReactNode }) {
  const t = await getDict();
  return (
    <main className="flex-1 bg-page text-body px-6 py-10">
      <div className="max-w-3xl mx-auto text-base leading-relaxed [&_a]:text-link [&_a]:underline [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-strong [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:ps-6">
        <h1 className="text-3xl font-bold text-strong">{title}</h1>
        {updated && <p className="text-sm text-soft">{t.updated}</p>}
        {english && t.englishOnly && <p className="font-semibold text-strong">{t.englishOnly}</p>}
        {english ? <div lang="en" dir="ltr">{children}</div> : children}
      </div>
    </main>
  );
}
