import type { Metadata } from 'next';
import Link from 'next/link';
import { getDict } from '../../../lib/i18n/server';
import InfoPage from '../../../components/InfoPage';

export const metadata: Metadata = {
  title: 'Privacy | PoloForge',
  description: 'What information PoloForge collects and what we do with it.',
};

export default async function PrivacyPage() {
  const t = await getDict();
  return (
    <InfoPage title={t.privacy} updated english>
      <p>We collect only what you choose to send us, and we don&rsquo;t sell it.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Launch notices.</strong> If you ask to be told when we open, we keep your email address and the date you signed up.</li>
        <li><strong>Contact messages.</strong> If you write to us, we keep your name, email address and message so we can answer you.</li>
        <li><strong>Order requests.</strong> If you send us an order request, we keep your name, email address, shipping address, notes and the items you chose.</li>
      </ul>
      <p>You can look around the shop without giving us any of this. Your cart is stored in your own browser until you send it. Your browser also remembers the language and the dark or light mode you pick. We don&rsquo;t collect card details on this site. You pay the invoice on Stripe&rsquo;s own page.</p>

      <h2>How we use it</h2>
      <p>We use your email address to send the launch notice you asked for, to answer your message, or to arrange your order.</p>

      <h2>Other companies involved</h2>
      <ul>
        <li><strong>Stripe</strong> sends the invoice and takes the payment, so we give it your name, email address and order details.</li>
        <li><strong>Resend</strong> delivers the email that tells us about your order or message.</li>
        <li><strong>Vercel</strong> runs this website, and <strong>Neon</strong> stores the information above for us. Like most web hosts, they may record technical details such as your internet (IP) address.</li>
        <li><strong>eBay</strong> supplies many of our item photos, so your browser contacts eBay to show them. Links to eBay listings take you to eBay&rsquo;s own site.</li>
        <li>Our <strong>feedback forum</strong> is separate software. It may set cookies, and anything you post there is public.</li>
      </ul>

      <h2>Your choices</h2>
      <p>To see, correct or delete the information we hold about you, or to stop hearing from us, <Link href="/contact">contact us</Link>.</p>

      <h2>Children</h2>
      <p>This site isn&rsquo;t meant for children under 13, and we don&rsquo;t knowingly collect their information.</p>
    </InfoPage>
  );
}
