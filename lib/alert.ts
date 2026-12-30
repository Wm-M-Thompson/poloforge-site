// Emails you when an order or a message comes in, through resend.com.
// Needs two settings in Vercel: RESEND_API_KEY and ALERT_EMAIL.
// The order or message is already saved, so a failed email never loses it.
export async function alertOwner(subject: string, text: string, replyTo: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ALERT_EMAIL;
  if (!key || !to) {
    console.warn('No alert was emailed: RESEND_API_KEY or ALERT_EMAIL is not set.');
    return;
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'PoloForge <onboarding@resend.dev>', to: [to], reply_to: replyTo, subject: subject.replace(/\s+/g, ' '), text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error('Alert email was refused:', res.status, await res.text());
  } catch (error) {
    console.error('Alert email was not sent:', error);
  }
}
