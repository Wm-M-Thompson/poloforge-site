import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage from '../../../components/InfoPage';
import { getDict } from '../../../lib/i18n/server';

export const metadata: Metadata = {
  title: 'Returns | PoloForge',
  description: 'Which PoloForge items can be returned, and what to do if something is wrong.',
};

export default async function ReturnsPage() {
  const t = await getDict();
  return (
    <InfoPage title={t.returns} updated>
      <p>{t.ret1}</p>

      <h2>{t.retCheckTitle}</h2>
      <p>{t.retCheck}</p>
      <ul>
        <li>{t.retNo}</li>
        <li>{t.retYes}</li>
      </ul>

      <h2>{t.retWrongTitle}</h2>
      <p>{t.retWrong} <Link href="/contact">{t.contactTitle}</Link></p>

      <h2>{t.retHowTitle}</h2>
      <p>{t.retHow} <Link href="/contact">{t.contactTitle}</Link></p>

      <h2>{t.retEbayTitle}</h2>
      <p>{t.retEbay}</p>
    </InfoPage>
  );
}
