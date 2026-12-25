import 'server-only';
import crypto from 'crypto';

function digest(value: string): Buffer {
  return crypto.createHash('sha256').update(value).digest();
}

// Checks the key typed into the admin forms against ADMIN_POST_KEY.
// There is deliberately no built-in default: this repo is public, so with no
// key configured every admin action is refused.
export function isValidAdminKey(candidate: unknown): boolean {
  const expected = process.env.ADMIN_POST_KEY;
  if (!expected) {
    console.error('ADMIN_POST_KEY is not set - denying all admin actions.');
    return false;
  }
  if (typeof candidate !== 'string' || !candidate) return false;
  return crypto.timingSafeEqual(digest(candidate), digest(expected));
}
