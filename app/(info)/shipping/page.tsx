import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage from '../../../components/InfoPage';
import { getDict } from '../../../lib/i18n/server';

export const metadata: Metadata = {
  title: 'Shipping | PoloForge',
  description: 'What shipping costs at PoloForge and where orders ship from.',
};

export default async function ShippingPage() {
  const t = await getDict();
  return (
    <InfoPage title={t.shipping} updated>
      <p>{t.ship1}</p>

      <h2>{t.shipCostTitle}</h2>
      <p>{t.shipCost}</p>

      <h2>{t.shipHowTitle}</h2>
      <p>{t.shipHow}</p>

      <h2>{t.shipFromTitle}</h2>
      <p>{t.shipFrom}</p>

      <h2>{t.shipWrongTitle}</h2>
      <p>{t.shipWrong} <Link href="/contact">{t.contactTitle}</Link></p>
    </InfoPage>
  );
}
