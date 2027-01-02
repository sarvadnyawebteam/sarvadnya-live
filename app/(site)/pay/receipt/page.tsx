import type { Metadata } from 'next';
import PayVerifyResult from './PayVerifyResult';

// CHANGE: 2027-01-02 — return URL for Razorpay Payment Link callbacks. noindex + dynamic;
// carries `.cart-receipt-page` so the existing print stylesheet strips the site chrome and
// prints ONLY the receipt, exactly like /checkout/success.

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'Payment receipt — Sarvadnya Infotech LLP',
};

export const dynamic = 'force-dynamic';

export default function PayReceiptPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main className="cart-receipt-page min-h-[70vh] bg-slate-50">
      <div className="mx-auto w-full max-w-2xl px-4 py-8">
        <PayVerifyResult searchParams={searchParams} />
      </div>
    </main>
  );
}
