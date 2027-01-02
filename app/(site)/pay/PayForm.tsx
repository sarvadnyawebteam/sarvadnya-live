'use client';

// CHANGE: 2027-01-02 — direct "pay any amount" form. The browser only sends the chosen
// integer paise + buyer details to /api/pay/create; the server creates the Razorpay Payment
// Link with our return URL and the browser redirects to Razorpay's hosted page. The payer
// never sees a secret, and success is verified again on /pay/receipt.

import { useMemo, useState, type FormEvent } from 'react';
import { formatINR } from '@/lib/cart/format';
import { validateCustomer } from '@/lib/order-status';
import { PAY_NOTE_MAX, parseRupeesToPaise } from '@/lib/pay';

interface CreateResponse {
  ok: boolean;
  shortUrl?: string;
  error?: string;
}

function Field({
  id,
  label,
  value,
  onChange,
  required,
  error,
  type = 'text',
  autoComplete,
  inputMode,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: 'text' | 'tel' | 'email' | 'decimal';
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[11px] font-bold uppercase tracking-wide text-slate-600">
        {label} {required && <span aria-hidden="true" className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] ${
          error ? 'border-red-300' : 'border-slate-300'
        }`}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-[11px] font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function PayForm() {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [customer, setCustomer] = useState({ name: '', email: '', phone: '' });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const amountPaise = useMemo(() => parseRupeesToPaise(amount), [amount]);
  const amountError = touched.amount && amountPaise === null
    ? 'Enter an amount between ₹1 and ₹1,00,00,000.'
    : undefined;

  const customerValidation = useMemo(() => validateCustomer(customer), [customer]);
  const detailsValid = customerValidation.ok && amountPaise !== null;

  const fieldError = (key: 'name' | 'email' | 'phone'): string | undefined => {
    if (!touched[key]) return undefined;
    if (customerValidation.ok === false) return customerValidation.errors[key];
    return undefined;
  };

  const setField = (key: 'name' | 'email' | 'phone', value: string) => {
    setCustomer((prev) => ({ ...prev, [key]: value }));
    setTouched((prev) => ({ ...prev, [key]: true }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setTouched({ amount: true, name: true, email: true, phone: true });
    if (!detailsValid || amountPaise === null) return;
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch('/api/pay/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amountPaise,
          note: note.trim().slice(0, PAY_NOTE_MAX),
          customer: {
            name: customer.name.trim(),
            email: customer.email.trim(),
            phone: customer.phone.trim(),
          },
        }),
      });
      const data = (await res.json().catch(() => ({}))) as CreateResponse;
      if (!res.ok || !data.ok || !data.shortUrl) {
        throw new Error(data.error || `Could not start the payment (HTTP ${res.status}).`);
      }
      // Same tab so Razorpay's callback returns here to /pay/receipt.
      window.location.assign(data.shortUrl);
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : 'Could not start the payment.');
    }
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-[#D4EAEA] bg-white p-5 shadow-sm sm:p-6">
      <div>
        <label htmlFor="pay-amount" className="block text-[11px] font-bold uppercase tracking-wide text-slate-600">
          Amount <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <div className="relative mt-1">
          <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg font-bold text-[#006569]">₹</span>
          <input
            id="pay-amount"
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => { setAmount(e.target.value); setTouched((p) => ({ ...p, amount: true })); }}
            placeholder="Enter any amount (min ₹1)"
            autoComplete="off"
            aria-invalid={amountError ? true : undefined}
            aria-describedby={amountError ? 'pay-amount-error' : 'pay-amount-help'}
            className={`w-full rounded-lg border py-3 pl-8 pr-3 text-lg font-bold tabular-nums text-slate-900 placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] ${
              amountError ? 'border-red-300' : 'border-slate-300'
            }`}
          />
        </div>
        {amountError ? (
          <p id="pay-amount-error" role="alert" className="mt-1 text-[11px] font-medium text-red-600">{amountError}</p>
        ) : (
          <p id="pay-amount-help" className="mt-1 text-[11px] text-slate-500">
            {amountPaise !== null ? `You will pay ${formatINR(amountPaise)} via Razorpay.` : 'Enter rupees; paise up to 2 decimals are supported.'}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor="pay-note" className="block text-[11px] font-bold uppercase tracking-wide text-slate-600">
          What is this payment for? <span className="font-medium normal-case tracking-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="pay-note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value.slice(0, PAY_NOTE_MAX))}
          placeholder="e.g. TSS renewal, invoice settlement, advance"
          maxLength={PAY_NOTE_MAX}
          autoComplete="off"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006569]"
        />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id="pay-name" label="Your name" required value={customer.name} onChange={(v) => setField('name', v)} error={fieldError('name')} autoComplete="name" />
        </div>
        <Field id="pay-email" label="Email" required type="email" value={customer.email} onChange={(v) => setField('email', v)} error={fieldError('email')} autoComplete="email" inputMode="email" />
        <Field id="pay-phone" label="Mobile number" required type="tel" value={customer.phone} onChange={(v) => setField('phone', v)} error={fieldError('phone')} autoComplete="tel" inputMode="tel" placeholder="10-digit mobile" />
      </div>

      <button
        type="submit"
        disabled={busy}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#006569] px-4 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all hover:bg-[#045A57] disabled:cursor-not-allowed disabled:bg-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] focus-visible:ring-offset-2"
      >
        {busy ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
            Opening secure payment…
          </>
        ) : (
          <>Pay {amountPaise !== null ? formatINR(amountPaise) : 'securely'} via Razorpay</>
        )}
      </button>

      {error && (
        <p role="status" className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-500">
        You will be redirected to Razorpay&apos;s secure payment page. After payment, Razorpay returns you here to a receipt you can print or save as PDF.
      </p>
    </form>
  );
}
