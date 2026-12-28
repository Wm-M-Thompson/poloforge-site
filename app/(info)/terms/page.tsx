import type { Metadata } from 'next';
import Link from 'next/link';
import { getDict } from '../../../lib/i18n/server';
import InfoPage from '../../../components/InfoPage';

export const metadata: Metadata = {
  title: 'Terms | PoloForge',
  description: 'The terms for using the PoloForge website.',
};

export default async function TermsPage() {
  const t = await getDict();
  return (
    <InfoPage title={t.terms} updated english>
      <p>These terms apply when you use PoloForge.com, a product of Thompson Software.</p>

      <h2>Order requests</h2>
      <p>We aren&rsquo;t taking payments on this site yet. An order request tells us what you&rsquo;d like to buy. It isn&rsquo;t a sale until we&rsquo;ve confirmed the price with you and you&rsquo;ve paid.</p>

      <h2>Buying on eBay</h2>
      <p>Item pages link to the matching eBay listing. If you buy there, your purchase is with the eBay seller, under that listing&rsquo;s terms and eBay&rsquo;s own rules.</p>

      <h2>Item details and prices</h2>
      <p>We try to keep descriptions, photos and prices accurate, but mistakes happen and items sell out. Prices here may differ from eBay. Colors can look different on your screen.</p>

      <h2>Brand names and logos</h2>
      <p>Brand names, team names and logos belong to their owners. Unless an item&rsquo;s page says otherwise, PoloForge isn&rsquo;t connected with those owners or endorsed by them. If you own a brand and have a concern about an item, please <Link href="/contact">contact us</Link>.</p>

      <h2>Using the site</h2>
      <p>Please don&rsquo;t misuse the site, try to break into it, or copy its contents for another store. Posts in the feedback forum must be lawful and honest, and we may remove posts that aren&rsquo;t.</p>

      <h2>Changes</h2>
      <p>We may update these terms, and the date at the top shows when we last did. Our <Link href="/shipping">shipping</Link>, <Link href="/returns">returns</Link> and <Link href="/privacy">privacy</Link> pages apply too.</p>
    </InfoPage>
  );
}
