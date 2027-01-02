// CHANGE: 2027-01-02 — pure helpers for the direct "pay any amount" page (client + server).
// Kept free of Node/Next/Mongo imports so the browser form and the server route validate the
// amount with the exact same rules. Money is integer paise, never a float.

export const MIN_PAY_PAISE = 100; // Razorpay's minimum charge is 100 paise (₹1)
export const MAX_PAY_PAISE = 1_000_000_000; // ₹1,00,00,000 — generous ceiling, safe integer
export const PAY_NOTE_MAX = 200;

/** True when the integer-paise amount is inside the accepted direct-pay range. */
export function isValidPayAmountPaise(amountPaise: number): boolean {
  return Number.isSafeInteger(amountPaise) && amountPaise >= MIN_PAY_PAISE && amountPaise <= MAX_PAY_PAISE;
}

/**
 * Parse a user-typed rupee string ("500", "500.5", "1,250.00") into integer paise.
 * Returns null for anything malformed, below ₹1, or above the ceiling. Uses string math on
 * the rupee/paise split so "19.99" can never become 1998 through floating-point rounding.
 */
export function parseRupeesToPaise(input: string): number | null {
  const raw = String(input ?? '').trim().replace(/,/g, '');
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(raw)) return null;
  const [whole, frac = ''] = raw.split('.');
  const rupees = Number(whole);
  if (!Number.isSafeInteger(rupees)) return null;
  const paise = rupees * 100 + Number((frac + '00').slice(0, 2));
  return isValidPayAmountPaise(paise) ? paise : null;
}
