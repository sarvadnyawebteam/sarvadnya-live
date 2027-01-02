import type { Metadata } from 'next';
import PayForm from './PayForm';

// CHANGE: 2027-01-02 — public "pay any amount" page behind the top-bar Pay link. noindex
// (transaction surface), force-dynamic so the page is never cached with stale build output.

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'Pay Sarvadnya Infotech LLP',
  description: 'Pay any amount securely to Sarvadnya Infotech LLP via Razorpay and get a printable receipt.',
};

export const dynamic = 'force-dynamic';

export default function PayPage() {
  return (
    <main className="min-h-[70vh] bg-slate-50 py-10 md:py-16">
      <div className="mx-auto w-full max-w-2xl px-4">
        <div className="mb-6">
          <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal-800">
            Secure payment
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#033B38] md:text-3xl">
            Pay Sarvadnya Infotech LLP
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Enter any amount, tell us what it is for, and pay securely via Razorpay. After payment
            you will return here to a printable receipt.
          </p>
        </div>
        <PayForm />
      </div>
    </main>
  );
}
