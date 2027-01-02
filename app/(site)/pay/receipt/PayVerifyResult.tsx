'use client';

// CHANGE: 2027-01-02 — server-verified result panel for a direct-pay Razorpay Payment Link.
// Mirrors /checkout/success/VerifyResult (same Receipt component, same print button, same
// copy posture), but it does NOT clear the cart (a direct payment is not a cart purchase).
// The page never trusts the callback query string: it posts the params to /api/pay/verify,
// which checks the Payment Link HMAC and fetches the captured payment from Razorpay.

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatINR } from '@/lib/cart/format';
import Receipt, { type ReceiptData } from '../../checkout/success/Receipt';

type Status = 'idle' | 'checking' | 'ok' | 'failed';

function first(v: string | string[] | undefined): string {
  return Array.isArray(v) ? (v[0] ?? '') : (v ?? '');
}

export default function PayVerifyResult({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [amount, setAmount] = useState<number | null>(null);
  const [message, setMessage] = useState<string>('');
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      let qs: Record<string, string | string[] | undefined>;
      try {
        qs = await searchParams;
      } catch {
        qs = {};
      }
      if (cancelled) return;

      const body = {
        paymentId: first(qs.razorpay_payment_id),
        paymentLinkId: first(qs.razorpay_payment_link_id),
        referenceId: first(qs.razorpay_payment_link_reference_id),
        status: first(qs.razorpay_payment_link_status),
        signature: first(qs.razorpay_signature),
      };

      if (!body.paymentId || !body.paymentLinkId || !body.referenceId || !body.status || !body.signature) {
        setStatus('failed');
        setMessage("We couldn't confirm this payment. Please try again or contact us for help.");
        return;
      }

      setStatus('checking');
      try {
        const res = await fetch('/api/pay/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          verified?: boolean;
          amount?: number | null;
          orderId?: string | null;
          razorpayOrderId?: string;
          razorpayPaymentId?: string;
          items?: { slug: string; name: string; qty: number; unitPaise: number; totalPaise: number }[] | null;
          customer?: { name?: string; email?: string; phone?: string; company?: string } | null;
          error?: string;
        };
        if (cancelled) return;
        if (res.ok && data.ok && data.verified) {
          setStatus('ok');
          const amountPaise = typeof data.amount === 'number' ? data.amount : null;
          setAmount(amountPaise);
          setReceipt({
            amountPaise,
            orderId: typeof data.orderId === 'string' ? data.orderId : null,
            razorpayOrderId: data.razorpayOrderId ?? '',
            razorpayPaymentId: data.razorpayPaymentId ?? body.paymentId,
            verifiedAt: new Date(),
            items: Array.isArray(data.items) && data.items.length > 0 ? data.items : null,
            totals: null,
            customer: data.customer && (data.customer.name || data.customer.email) ? data.customer : null,
            tssSerials: null,
          });
        } else {
          setStatus('failed');
          setMessage(data.error || "We couldn't confirm this payment. Please try again or contact us for help.");
        }
      } catch {
        if (!cancelled) {
          setStatus('failed');
          setMessage("We couldn't confirm your payment right now. Please try again shortly.");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
    // searchParams is the async prop from the server page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print:rounded-none print:border-0 print:p-0 print:shadow-none">
      {status === 'checking' || status === 'idle' ? (
        <>
          <h1 className="text-xl font-bold text-slate-900">Confirming your payment&hellip;</h1>
          <p className="mt-2 text-sm text-slate-600">
            Just a moment &mdash; we&apos;re checking everything is in order.
          </p>
        </>
      ) : status === 'ok' ? (
        <>
          <div className="print:hidden">
            <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal-800">
              Payment confirmed
            </span>
            <h1 className="mt-3 text-xl font-bold text-slate-900">Thank you for your payment!</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your payment went through and a receipt is below.
              {amount !== null && (
                <>
                  {' '}
                  Amount paid: <strong className="tabular-nums">{formatINR(amount)}</strong>.
                </>
              )}
            </p>
          </div>

          {receipt && (
            <div className="mt-6 print:mt-0">
              <Receipt data={receipt} />

              <button
                type="button"
                onClick={() => window.print()}
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#006569] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#045A57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] focus-visible:ring-offset-2 sm:w-auto print:hidden"
              >
                <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 8V3h8v5M6 14H4.5A1.5 1.5 0 0 1 3 12.5v-3A1.5 1.5 0 0 1 4.5 8h11A1.5 1.5 0 0 1 17 9.5v3a1.5 1.5 0 0 1-1.5 1.5H14" />
                  <path d="M6 12h8v5H6z" />
                </svg>
                Save receipt as PDF
              </button>
              <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:hidden">
                Opens your phone&apos;s print sheet &mdash; choose &ldquo;Save as PDF&rdquo; there.
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-red-800">
            Not confirmed
          </span>
          <h1 className="mt-3 text-xl font-bold text-slate-900">We couldn&apos;t confirm your payment</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{message}</p>
        </>
      )}

      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#006569] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#045A57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] focus-visible:ring-offset-2"
        >
          Continue
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#006569]/40 px-5 text-sm font-semibold text-[#006569] transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] focus-visible:ring-offset-2"
        >
          Talk to a consultant
        </Link>
      </div>
    </div>
  );
}
