'use client';

import { useState, FormEvent } from 'react';
import { useLanguage } from '../../components/Language';
import { errorText } from '../../lib/i18n/settings';

// Two dots in a row (wm..name@example.com) are never valid.
const EMAIL_REGEX = /^(?!.*\.\.)[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailSignupForm({
  source,
  buttonLabel,
  placeholder = 'you@example.com',
}: {
  // Identifies which page/feature this signup came from (e.g. "donate_referral").
  // Gets stored alongside the email so you can tell your different forms apart later.
  source: string;
  buttonLabel?: string;
  placeholder?: string;
}) {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!EMAIL_REGEX.test(email.trim())) {
      setError(t.errorEmail);
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch('/api/email-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), source }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(errorText(data.error, t));
        setStatus('idle');
        return;
      }

      setStatus('success');
      setEmail('');
    } catch {
      setError(t.errorNetwork);
      setStatus('idle');
    }
  }

  if (status === 'success') {
    return (
      <p role="status" className="rounded-lg border border-green-600 bg-good-panel px-4 py-4 text-center text-lg font-semibold text-good">
        {t.signedUp}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-4">
        <input
          type="email"
          aria-label={t.yourEmail}
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border-2 border-gray-300 bg-white px-5 py-4 text-lg text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full rounded-lg bg-blue-600 px-6 py-4 text-lg font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {status === 'submitting' ? t.sending : (buttonLabel ?? t.notifyMe)}
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-center text-base text-alert">{error}</p>}
    </form>
  );
}
