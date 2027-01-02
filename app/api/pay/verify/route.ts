import { NextResponse } from 'next/server';
import { assertKeys, fetchPaymentDetails, isLiveMode, verifyPaymentLinkSignature } from '@/lib/cart/payment';
import { createTransactionLimiter } from '@/lib/cart/transaction-limit';
import { getDb } from '@/lib/mongodb-utils';
import { isIgnoredRequest } from '@/lib/visitors';
import { orderStatusChangeUpdate } from '@/lib/order-status';

// CHANGE: 2027-01-02 — server-verified result for a direct-pay Razorpay Payment Link.
// WHY: the /pay/receipt page receives razorpay_* query params from Razorpay's redirect.
// Those params are attacker-controllable, so the page asserts NOTHING on its own: it posts
// them here. This route verifies the Payment Link HMAC with crypto.timingSafeEqual, requires
// the link status to be `paid`, then reads the actual payment from Razorpay's API (amount,
// currency, captured status, email/contact) before returning anything the receipt renders.
//
// SECURITY INVARIANTS:
//  - assertKeys() runs before parsing (fail-closed mode/keys gate, same as the cart).
//  - The HMAC over `${paymentLinkId}|${referenceId}|${status}|${paymentId}` is the ONLY
//    verification step. The amount is never taken from the request or the callback URL.
//  - The order lookup is by razorpayPaymentLinkId; the DB update is idempotent
//    (created -> verified only), matching /api/cart/webhook.

export const runtime = 'nodejs';
export const maxDuration = 60;

const verifyLimiter = createTransactionLimiter({
  ip: { limit: Number(process.env.PAY_VERIFY_RATE_LIMIT || 60), windowMs: 60_000 },
  order: { limit: Number(process.env.PAY_VERIFY_ORDER_LIMIT || 12), windowMs: 60_000 },
});

function getClientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

const RAZORPAY_ID_RE = /^[A-Za-z0-9_]{1,64}$/;
const STATUS_RE = /^[a-z_]{1,32}$/;

function normalizedCustomer(raw: unknown): { name: string; email: string; phone: string; company?: string } | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  const customer: { name: string; email: string; phone: string; company?: string } = {
    name: typeof o.name === 'string' ? o.name : '',
    email: typeof o.email === 'string' ? o.email : '',
    phone: typeof o.phone === 'string' ? o.phone : '',
  };
  const company = typeof o.company === 'string' ? o.company : '';
  if (company) customer.company = company;
  return customer;
}

export async function POST(request: Request) {
  // 0. Mode/keys guard first.
  try {
    assertKeys();
  } catch (err) {
    return NextResponse.json(
      { ok: false, verified: false, error: err instanceof Error ? err.message : 'Razorpay is not configured.' },
      { status: 503 },
    );
  }

  // 1. Per-IP burst brake before parsing.
  const ip = getClientIp(request);
  const ipDecision = verifyLimiter.check({ ip });
  if (ipDecision.limited) {
    return NextResponse.json(
      { ok: false, verified: false, error: 'Too many attempts. Wait a moment and try again.', scope: ipDecision.scope },
      { status: 429, headers: ipDecision.headers },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, verified: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const paymentId = typeof body.paymentId === 'string' ? body.paymentId : '';
  const paymentLinkId = typeof body.paymentLinkId === 'string' ? body.paymentLinkId : '';
  const referenceId = typeof body.referenceId === 'string' ? body.referenceId : '';
  const status = typeof body.status === 'string' ? body.status : '';
  const signature = typeof body.signature === 'string' ? body.signature : '';

  if (
    !RAZORPAY_ID_RE.test(paymentId) ||
    !RAZORPAY_ID_RE.test(paymentLinkId) ||
    !referenceId ||
    !RAZORPAY_ID_RE.test(referenceId) ||
    !STATUS_RE.test(status) ||
    !signature
  ) {
    return NextResponse.json(
      { ok: false, verified: false, error: 'Missing or malformed payment details.' },
      { status: 400 },
    );
  }

  // 2. Per-link brute-force brake (same shape as the cart verify route).
  const orderDecision = verifyLimiter.check({ order: `${paymentLinkId}:${ip}` });
  if (orderDecision.limited) {
    return NextResponse.json(
      { ok: false, verified: false, error: 'Too many attempts for this payment. Please try again shortly.', scope: orderDecision.scope },
      { status: 429, headers: orderDecision.headers },
    );
  }

  // 3. The HMAC is the only trust boundary.
  if (!verifyPaymentLinkSignature({ paymentLinkId, referenceId, status, paymentId, signature })) {
    return NextResponse.json(
      { ok: false, verified: false, error: 'The payment signature did not verify.' },
      { status: 400 },
    );
  }

  // 4. A signature can exist for a link that is still unpaid/partially paid; a receipt only
  //    makes sense once the Payment Link is fully paid.
  if (status !== 'paid') {
    return NextResponse.json(
      { ok: false, verified: false, error: 'This payment is not complete yet.' },
      { status: 400 },
    );
  }

  // 5. Read the authoritative payment from Razorpay. This supplies the amount, currency,
  //    capture state and payer contact for the receipt; none of it comes from the URL.
  const payment = await fetchPaymentDetails(paymentId);
  if (!payment || payment.id !== paymentId) {
    return NextResponse.json(
      { ok: false, verified: false, error: 'Could not load the payment details from Razorpay. Please refresh and try again.' },
      { status: 502 },
    );
  }
  if (!payment.captured) {
    return NextResponse.json(
      { ok: false, verified: false, error: 'The payment has not been captured yet.' },
      { status: 400 },
    );
  }

  // 6. Load our order by the payment link id (the client cannot tell us which order this is).
  let stored: Record<string, unknown> | null = null;
  try {
    const db = await getDb();
    stored = (await db
      .collection('orders')
      .findOne({ razorpayPaymentLinkId: paymentLinkId }, { projection: { _id: 0 } } as never)) as Record<string, unknown> | null;
  } catch {
    stored = null;
  }
  // A stored order whose reference does not match the signed reference is not ours for this
  // callback; ignore it rather than mixing another order's customer/note into the receipt.
  if (stored && typeof stored.orderId === 'string' && stored.orderId !== referenceId) {
    stored = null;
  }

  // 7. Idempotent created -> verified advance (same audit vocabulary as the cart flow).
  if (stored && !isIgnoredRequest(request)) {
    try {
      const db = await getDb();
      const chg = orderStatusChangeUpdate('verified', {
        note: `Payment ${paymentId} verified`,
        actor: 'system',
      });
      const set: Record<string, unknown> = {
        ...chg.$set,
        razorpayPaymentId: paymentId,
        capturedPaise: payment.amountPaise,
      };
      if (payment.orderId) set.razorpayOrderId = payment.orderId;
      await db.collection('orders').updateOne(
        { razorpayPaymentLinkId: paymentLinkId, status: 'created' },
        { $set: set, $push: chg.$push } as never,
      );
    } catch {
      // Non-fatal: the signature and Razorpay payment already proved the payment.
    }
  }

  // 8. Build the receipt data from server-verified values only.
  const storedCustomer = normalizedCustomer(stored?.customer);
  const customer = storedCustomer ?? {
    name: '',
    email: payment.email,
    phone: payment.contact,
  };
  const note = typeof stored?.note === 'string' && stored.note ? stored.note : '';
  const itemName = note ? `Payment - ${note}` : 'Payment received';
  const orderId = typeof stored?.orderId === 'string' && stored.orderId ? stored.orderId : referenceId;
  const razorpayOrderId =
    payment.orderId ||
    (typeof stored?.razorpayOrderId === 'string' && stored.razorpayOrderId ? stored.razorpayOrderId : paymentLinkId);

  return NextResponse.json({
    ok: true,
    verified: true,
    amount: payment.amountPaise,
    orderId,
    razorpayOrderId,
    razorpayPaymentId: paymentId,
    persisted: Boolean(stored),
    customer,
    tssSerials: null,
    testMode: !isLiveMode(),
    items: [{
      slug: 'direct-payment',
      name: itemName,
      qty: 1,
      unitPaise: payment.amountPaise,
      totalPaise: payment.amountPaise,
    }],
    totals: null,
  });
}
