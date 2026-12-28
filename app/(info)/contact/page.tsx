import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '../../../components/ContactForm';
import { getDict } from '../../../lib/i18n/server';
import InfoPage from '../../../components/InfoPage';

export const metadata: Metadata = {
  title: 'Contact | PoloForge',
  description: 'Send a message to PoloForge.',
};

export default async function ContactPage() {
  const t = await getDict();
  return (
    <InfoPage title={t.contactTitle}>
      <p>{t.contactLead}</p>
      <ContactForm />
      <p className="text-sm text-soft">{t.contactPrivacy} <Link href="/privacy">{t.privacy}</Link></p>
    </InfoPage>
  );
}
