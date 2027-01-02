import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { assertKeys, createPaymentLink, getMode, isLiveMode } from '@/lib/cart/payment';
import { createTransactionLimiter, identityFingerprint } from '@/lib/cart/transaction-limit';
import { getDb } from '@/lib/mongodb-utils';
import { isIgnoredRequest } from '@/lib/visitors';
import { validateCustomer } from '@/lib/order-status';
import { SITE_URL } from '@/lib/seo';
import { MAX_PAY_PAISE, MIN_PAY_PAISE, PAY_NOTE_MAX, isValidPayAmountPaise } from '@/lib/pay';

// CHANGE: 2027-01-02 — direct "pay any amount" entry point for the top-bar Pay link.
// WHY: the fixed razorpay.me handle accepts any amount, but Razorpay's hosted page hardcodes
// its callback back to itself, so a payer can never return to our site for a receipt. This
// route creates a per-payment Razorpay Payment Link with callback_url=/pay/receipt. The payer
// still chooses the amount (min ₹1, Razorpay's minimum); the server validates the integer
// paise figure, creates the link, and stores the reference/order for the return verification.
//
// SECURITY: assertKeys() runs before anything else (same fail-closed mode gate as the cart).
// The client never sees the API secret. The callback URL is fixed to our canonical site URL,
// never taken from the request body, so this route cannot be used as an open redirect.

export const runtime = 'nodejs';
export const maxDuration = 60;

// Amount bounds and the rupee-string parser live in lib/pay.ts so the browser and server
// validate with the exact same rules. NOTE_MAX is the shared note cap.
const NOTE_MAX = PAY_NOTE_MAX;

const createLimiter = createTransactionLimiter({
  // Burst brake per IP, env-overridable (PAY_CREATE_RATE_LIMIT).
  ip: { limit: Number(process.env.PAY_CREATE_RATE_LIMIT || 15), windowMs: 60_000 },
  // The same buyer opening payment links repeatedly across IPs.
  identity: { limit: Number(process.env.PAY_CREATE_IDENTITY_LIMIT || 10), windowMs: 300_000 },
});

function getClientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function parseAmountPaise(raw: unknown): number | null {
  if (typeof raw === 'number') {
    return Number.isSafeInteger(raw) ? raw : null;
  }
  if (typeof raw === 'string' && /^\d{1,12}$/.test(raw.trim())) {
    const n = Number(raw.trim());
    return Number.isSafeInteger(n) ? n : null;
  }
  return null;
}

export async function POST(request: Request) {
  // 1. Mode/keys guard first. Nothing runs unless configured keys match RAZORPAY_MODE.
  try {
    assertKeys();
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Razorpay is not configured.' },
      { status: 503 },
    );
  }

  // 2. Per-IP burst brake before parsing.
  const ip = getClientIp(request);
  const ipDecision = createLimiter.check({ ip });
  if (ipDecision.limited) {
    return NextResponse.json(
      { ok: false, error: 'Too many payment attempts. Wait a moment and try again.', scope: ipDecision.scope },
      { status: 429, headers: ipDecision.headers },
    );
  }

  // 3. Parse + validate the body.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }
  const src = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;

  const amountPaise = parseAmountPaise(src.amountPaise);
  if (amountPaise === null || amountPaise < MIN_PAY_PAISE) {
    return NextResponse.json({ ok: false, error: 'Enter an amount of at least ₹1.' }, { status: 400 });
  }
  if (amountPaise > MAX_PAY_PAISE || !isValidPayAmountPaise(amountPaise)) {
    return NextResponse.json({ ok: false, error: 'Amount is too large. Please contact us for this payment.' }, { status: 400 });
  }

  const customerResult = validateCustomer(src.customer);
  if (customerResult.ok === false) {
    return NextResponse.json(
      { ok: false, error: 'Please complete your details.', errors: customerResult.errors },
      { status: 400 },
    );
  }

  const rawNote = typeof src.note === 'string' ? src.note : '';
  // eslint-disable-next-line no-control-regex
  const note = rawNote.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, NOTE_MAX);

  // 4. Per-identity brake: the same buyer creating link after link.
  const identityDecision = createLimiter.check({
    identity: identityFingerprint(customerResult.value.email, customerResult.value.phone),
  });
  if (identityDecision.limited) {
    return NextResponse.json(
      { ok: false, error: 'Too many payment attempts for these details. Please try again shortly.', scope: identityDecision.scope },
      { status: 429, headers: identityDecision.headers },
    );
  }

  // 5. Create the Razorpay Payment Link with an explicit return URL to our receipt page.
  const orderId = `pay_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
  const siteUrl = (String(process.env.SITE_URL || '').replace(/\/+$/, '') || SITE_URL).replace(/\/+$/, '');
  const callbackUrl = `${siteUrl}/pay/receipt`;
  const description = `Payment to Sarvadnya Infotech LLP${note ? ` - ${note}` : ''}`;

  let link;
  try {
    link = await createPaymentLink({
      amountPaise,
      referenceId: orderId,
      description,
      callbackUrl,
      customer: customerResult.value,
      notes: {
        source: 'direct-pay',
        orderId,
        ...(note ? { note } : {}),
        mode: getMode(),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Could not create the payment link.' },
      { status: 502 },
    );
  }

  // 6. Persist the order for the return receipt + webhook backstop, unless ignored (localhost).
  const persist = !isIgnoredRequest(request);
  if (persist) {
    try {
      const db = await getDb();
      const now = new Date();
      await db.collection('orders').insertOne({
        orderId,
        source: 'direct-pay',
        razorpayPaymentLinkId: link.id,
        razorpayOrderId: null,
        razorpayPaymentId: null,
        amountPaise: link.amount,
        currency: link.currency,
        items: [{
          slug: 'direct-payment',
          name: note ? `Payment - ${note}` : 'Payment received',
          qty: 1,
          unitPaise: link.amount,
          totalPaise: link.amount,
        }],
        subtotalPaise: link.amount,
        gstPaise: 0,
        discountPaise: 0,
        totalPaise: link.amount,
        customer: customerResult.value,
        note: note || null,
        status: 'created',
        statusHistory: [{ to: 'created', at: now, actor: 'system' }],
        testMode: !isLiveMode(),
        ip,
        paymentLinkUrl: link.shortUrl,
        createdAt: now,
        updatedAt: now,
      } as never);
    } catch {
      // Non-fatal: the link is already created; verify falls back to Razorpay's payment record.
    }
  }

  return NextResponse.json({
    ok: true,
    orderId,
    paymentLinkId: link.id,
    shortUrl: link.shortUrl,
    amountPaise: link.amount,
    currency: link.currency,
    testMode: !isLiveMode(),
    persisted: persist,
  });
}
