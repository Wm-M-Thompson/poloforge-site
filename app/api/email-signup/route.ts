import { NextResponse } from 'next/server';
import { getDb } from '../../../lib/db';

const EMAIL = /^(?!.*\.\.)[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const source = typeof body?.source === 'string' ? body.source.trim().slice(0, 50) : '';

  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Please check your email address for typos.' }, { status: 400 });
  }

  try {
    // Signing up twice keeps the first sign-up and is not an error.
    await getDb().emailSignup.createMany({ data: [{ email, source }], skipDuplicates: true });
  } catch (error) {
    console.error('Email signup was not saved:', error);
    return NextResponse.json(
      { error: 'Sorry, we could not save your email. Please try again later.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true });
}
