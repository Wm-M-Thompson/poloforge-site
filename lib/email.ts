// Two dots in a row (wm..name@example.com) are never valid.
const EMAIL = /^(?!.*\.\.)[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns the address tidied up, or '' if it can't be right.
export function cleanEmail(value: unknown): string {
  const email = typeof value === 'string' ? value.trim().toLowerCase() : '';
  return email.length <= 254 && EMAIL.test(email) ? email : '';
}
