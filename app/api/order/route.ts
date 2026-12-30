import { randomInt } from 'node:crypto';
import { NextResponse, after } from 'next/server';
import { alertOwner } from '../../../lib/alert';
import { getItemById } from '../../../lib/data';
import { getDb } from '../../../lib/db';
import { cleanEmail } from '../../../lib/email';
import { sizeChoice } from '../../../lib/sizes';

const MAX_PER_HOUR = 5;
const MAX_LINES = 40;
const MAX_QTY = 10;

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function refuse(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

// Easy to read out loud: no letters or digits that look alike.
function newOrderNumber(): string {
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return `PF-${Array.from({ length: 7 }, () => letters[randomInt(letters.length)]).join('')}`;
}

// Titles and prices come from our own list, never from the browser.
function readLines(value: unknown) {
  if (!Array.isArray(value) || value.length < 1 || value.length > MAX_LINES) return null;
  const lines = [];
  for (const raw of value) {
    const item = getItemById(text(raw?.id, 30));
    const qty = raw?.qty;
    if (!item || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
    const size = text(raw.size, 20);
    const choice = sizeChoice(item.Title);
    if (choice.sizes.length > 0 ? !choice.sizes.includes(size) : choice.ask && !size) return null;
    lines.push({ listingId: item.ListingId, title: item.Title, size, qty, price: item.PriceText });
  }
  return lines;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  // The hidden box was filled in, so this came from a program, not a person.
  if (text(body?.website, 10)) return NextResponse.json({ orderNumber: newOrderNumber() });

  const name = text(body?.name, 100);
  const email = cleanEmail(body?.email);
  const address = text(body?.address, 500);
  const note = text(body?.note, 2000);
  const lines = readLines(body?.lines);
  if (!name) return refuse('name', 400);
  if (!email) return refuse('email', 400);
  if (!address) return refuse('address', 400);
  if (!lines) return refuse('cart', 400);

  const orderNumber = newOrderNumber();
  try {
    const db = getDb();
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recent = await db.orderRequest.count({ where: { email, createdAt: { gte: hourAgo } } });
    if (recent >= MAX_PER_HOUR) return refuse('busy', 429);
    await db.orderRequest.create({ data: { orderNumber, name, email, address, note, lines } });
  } catch (error) {
    console.error('Order was not saved:', error);
    return refuse('server', 500);
  }

  after(() =>
    alertOwner(
      `New order ${orderNumber} from ${name}`,
      [
        `Order ${orderNumber}`,
        '',
        ...lines.flatMap((l) => [`${l.qty} x ${l.title}`, `   ${l.size ? `Size ${l.size}, ` : ''}${l.price} each`, `   https://poloforge.com/shop/item/${l.listingId}`]),
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Ship to:\n${address}`,
        `Note: ${note || 'none'}`,
        '',
        'Nothing has been paid yet. Check the exact price and stock, then send the buyer an invoice from Stripe.',
      ].join('\n'),
      email,
    ),
  );
  return NextResponse.json({ orderNumber });
}
