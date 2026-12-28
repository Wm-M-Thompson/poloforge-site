'use client';

import { useState, FormEvent } from 'react';

// Two dots in a row (wm..name@example.com) are never valid.
const EMAIL_REGEX = /^(?!.*\.\.)[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailSignupForm({
  source,
  buttonLabel = 'Sign Up',
  placeholder = 'you@example.com',
}: {
  // Identifies which page/feature this signup came from (e.g. "donate_referral").
  // Gets stored alongside the email so you can tell your different forms apart later.
  source: string;
  buttonLabel?: string;
  placeholder?: string;
}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please check your email address for typos.');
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
        setError(data.error || 'Something went wrong. Please try again.');
        setStatus('idle');
        return;
      }

      setStatus('success');
      setEmail('');
    } catch {
      setError('Network error. Please try again.');
      setStatus('idle');
    }
  }

  if (status === 'success') {
    return (
      <p role="status" className="rounded-lg border border-green-500 bg-green-950 px-4 py-4 text-center text-lg font-semibold text-green-200">
        Thanks — you&apos;re on the list. We&apos;ll be in touch.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-4">
        <input
          type="email"
          aria-label="Email address"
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
          {status === 'submitting' ? 'Submitting…' : buttonLabel}
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-center text-base text-red-300">{error}</p>}
    </form>
  );
}
