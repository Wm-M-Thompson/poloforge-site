'use client';

import { useState, type FormEvent } from 'react';
import { errorText } from '../lib/i18n/settings';
import { useLanguage } from './Language';

const field = 'mt-1 w-full rounded-lg border-2 border-gray-300 bg-white px-4 py-3 text-lg text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500';

export default function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setError('');
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus('sent');
        return;
      }
      const data = await res.json().catch(() => ({}));
      setError(errorText(data.error, t));
    } catch {
      setError(t.errorNetwork);
    }
    setStatus('idle');
  }

  if (status === 'sent') {
    return (
      <p role="status" className="rounded-lg border border-green-600 bg-good-panel px-4 py-4 text-lg font-semibold text-good">
        {t.messageSent}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
      <label className="font-semibold text-strong">
        {t.yourName}
        <input name="name" autoComplete="name" maxLength={100} className={field} />
      </label>
      <label className="font-semibold text-strong">
        {t.yourEmail}
        <input name="email" type="email" autoComplete="email" maxLength={254} className={field} />
      </label>
      <label className="font-semibold text-strong">
        {t.message}
        <textarea name="message" rows={6} maxLength={5000} className={field} />
      </label>
      {/* Hidden from people. Programs that fill in every box give themselves away. */}
      <div aria-hidden="true" className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && <p role="alert" className="text-alert">{error}</p>}
      <button type="submit" disabled={status === 'sending'} className="rounded-lg bg-[#7a1518] px-6 py-4 text-lg font-semibold text-white hover:bg-[#951b1f] disabled:opacity-50">
        {status === 'sending' ? t.sending : t.sendMessage}
      </button>
    </form>
  );
}
