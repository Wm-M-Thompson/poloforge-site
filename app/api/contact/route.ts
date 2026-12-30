import { NextResponse, after } from 'next/server';
import { alertOwner } from '../../../lib/alert';
import { getDb } from '../../../lib/db';
import { cleanEmail } from '../../../lib/email';

const MAX_PER_HOUR = 5;

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function refuse(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  // The hidden box was filled in, so this came from a program, not a person.
  if (text(body?.website, 10)) return NextResponse.json({ success: true });

  const name = text(body?.name, 100);
  const email = cleanEmail(body?.email);
  const message = text(body?.message, 5000);
  if (!name) return refuse('name', 400);
  if (!email) return refuse('email', 400);
  if (!message) return refuse('message', 400);

  try {
    const db = getDb();
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recent = await db.contactMessage.count({ where: { email, createdAt: { gte: hourAgo } } });
    if (recent >= MAX_PER_HOUR) return refuse('busy', 429);
    await db.contactMessage.create({ data: { name, email, message } });
  } catch (error) {
    console.error('Contact message was not saved:', error);
    return refuse('server', 500);
  }

  after(() => alertOwner(`New message from ${name}`, `${message}\n\nFrom: ${name}\nEmail: ${email}`, email));
  return NextResponse.json({ success: true });
}
