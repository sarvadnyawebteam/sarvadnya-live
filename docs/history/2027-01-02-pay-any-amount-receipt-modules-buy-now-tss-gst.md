# 2027-01-02 — Pay-any-amount Razorpay return receipt, trial removal, module Buy Now + 18% GST, TSS 2-year discount-before-GST

## 1. Top-bar Pay → site-hosted pay-any-amount → return receipt

- **Why not the fixed `razorpay.me/@sarvadnyainfotechllp` link?** The hosted Razorpay.me page accepts any amount, but its bundle hardcodes `callback_url: location.href` (the razorpay.me page itself). It therefore cannot return a payer to our site or show our receipt. The top-bar **Pay** link in `SiteChrome` now opens our own `/pay` page instead; the page still sends the payer to Razorpay for any amount and returns to our receipt.
- **New `/pay` page** (`app/(site)/pay/page.tsx` + `PayForm.tsx`): amount in rupees (min ₹1, max ₹1,00,00,000, up to 2 decimals), optional purpose note, required name/email/10-digit mobile (reuses `validateCustomer`), noindex + `force-dynamic`. Posts `{ amountPaise, note, customer }` to `/api/pay/create`, then redirects the same tab to Razorpay's `short_url`.
- **New `lib/pay.ts`** pure shared helpers: `parseRupeesToPaise` (string math, no float rounding), `isValidPayAmountPaise`, `MIN_PAY_PAISE=100`, `MAX_PAY_PAISE=1_000_000_000`, `PAY_NOTE_MAX=200`.
- **New `lib/cart/payment.ts` helpers** (same mode-aware fail-closed seam as the cart):
  - `createPaymentLink()` — creates a per-payment Razorpay Payment Link with `callback_url` fixed to `${SITE_URL}/pay/receipt`, `callback_method: 'get'`, `reference_id = pay_<uuid20>`, notify email/SMS.
  - `verifyPaymentLinkSignature()` — `crypto.timingSafeEqual` over `HMAC-SHA256(secret, "${paymentLinkId}|${referenceId}|${status}|${paymentId}")`; the only trust boundary for the callback.
  - `fetchPaymentDetails()` — server-to-server `payments.fetch(paymentId)` for amount, currency, captured state and payer email/contact; returns null on failure so no amount is ever invented.
- **New `POST /api/pay/create`**: `assertKeys()` first → IP/identity rate limits (`PAY_CREATE_RATE_LIMIT`, `PAY_CREATE_IDENTITY_LIMIT`) → validates amount/customer → creates the link → persists an `orders` doc (`source: 'direct-pay'`, `razorpayPaymentLinkId`, customer, note, `status: 'created'`, statusHistory) unless `isIgnoredRequest()` (loopback).
- **New `POST /api/pay/verify`**: `assertKeys()` → IP/link rate limits (`PAY_VERIFY_RATE_LIMIT`, `PAY_VERIFY_ORDER_LIMIT`) → validates ids → HMAC verify → requires `status === 'paid'` → fetches the captured payment from Razorpay → loads the order by `razorpayPaymentLinkId` → idempotent `created -> verified` advance → returns receipt fields. Amount never comes from the callback URL.
- **New `/pay/receipt` page** (`app/(site)/pay/receipt/page.tsx` + `PayVerifyResult.tsx`): noindex, `force-dynamic`, `.cart-receipt-page` print scope. Mirrors `/checkout/success` (same `Receipt` component, print button, copy posture) but does **not** clear the cart. One `<h1>` per state; added to `scripts/h1-audit.mjs` allowlist (mutually exclusive branches).
- **Webhook backstop**: `/api/cart/webhook` now also handles `payment_link.paid` — matches the direct-pay order by `razorpayPaymentLinkId` and does the same idempotent `created -> verified` advance with payment id, order id and captured amount.
- **Security/robots**: `/pay` + `/pay/` added to `app/robots.ts` `PRIVATE_PATHS`; both new write routes added to `scripts/security-audit.mjs` `writeRoutes`; `SiteChrome` Pay link comment records why direct razorpay.me cannot return.

## 2. ₹1 payment trial removed (no longer trial)

- Deleted `app/(site)/checkout/trial/` (`page.tsx`, `TrialPay.tsx`) and `scripts/remove-payment-trial.mjs`.
- Removed `PAYMENT_TRIAL_SLUG`, the `payment-trial-1rupee` `priced()` row, `lib/prices.ts` re-export, `lib/prices-catalog.d.mts` declaration, `scripts/cart-test.mjs` trial assertion, and the `remove:payment-trial` npm script.
- Live DB: deleted the `payment-trial-1rupee` document from `prices` (18 → 17 docs).
- Fixed `/api/prices` `source` detection: the old `prices.length <= 17` heuristic mislabeled a 17-doc live collection as `fallback`; `lib/prices-server.ts` now exports `getPricesWithSource()` and the route reports the real source.

## 3. Module Buy Now + 18% GST

- **Price catalogue** (`lib/prices-catalog.mjs`): five published-price modules are now `priced` with `gstPct: 18`:
  - CFA (`cf-agencies`): base ₹25,000 → GST ₹4,500 → **₹29,500**
  - Housing Society (`housing-societies`): base ₹18,000 → GST ₹3,240 → **₹21,240**
  - SalesMan / Agent (`sales-commission`): base ₹4,500 → GST ₹810 → **₹5,310**
  - Container Handling (`container-handling`): base ₹18,000 → GST ₹3,240 → **₹21,240**
  - Garment / Footwear (`garment-retail`): base ₹15,000 → GST ₹2,700 → **₹17,700**
- `logistics-transport` (On request) and `excel-to-tally` remain `unpriced`.
- **Hero Buy Now**: `app/(site)/modules/[slug]/page.tsx` computes `canBuy` from the catalogue and renders `<BuyNowButton slug={detail.id} label="Buy Now" variant="hero" />` in the hero CTA row only for buyable modules. `BuyNowButton` gained a `hero` variant matching the dark hero CTA style.
- **Pricing block**: `ModuleCta` gained optional `slug`; when the module is sellable it shows `+ 18% GST · ₹X total` under the listed base price and renders a `Buy Now` button after revealing the price. Transport remains demo/quote-only.
- **Live DB**: updated the five module rows in `prices` to `priced` with base/gst/payable (and left `logistics-transport` / `excel-to-tally` unpriced).
- **Tests**: `scripts/cart-test.mjs` module assertions updated (priced module totals + GST; unpriced module checks now use `logistics-transport`); `check:modules` 140/140 still passes.

## 4. TSS 2-year pricing: 10% off base first, then 18% GST

- **Rule (owner):** 2-year base = 2 × 1-year. Take 10% off the **base**, then add 18% GST on the discounted taxable value — not a discount off the GST-inclusive end price.
  - Single: base ₹9,000 − 10% (₹900) = ₹8,100 + 18% GST (₹1,458) = **₹9,558**
  - Multi: base ₹27,000 − 10% (₹2,700) = ₹24,300 + 18% GST (₹4,374) = **₹28,674**
  - Auditor: base ₹13,500 − 10% (₹1,350) = ₹12,150 + 18% GST (₹2,187) = **₹14,337**
- **Model**: added optional `discountBeforeGst?: boolean` to `PriceItem` (`lib/prices-catalog.d.mts`, `lib/prices-catalog.mjs`, `lib/prices.ts`, `lib/prices-server.ts`, `scripts/seed_prices.mjs`).
  - `computePayablePaise(base, gst, discount, discountBeforeGst=false)` computes `(base − discount) + round((base − discount) × gst / 100)` for flagged rows; legacy rows keep `base + round(base × gst/100) − discount` (so the 25% TallyPrime upgrade stays ₹39,825).
  - `lib/cart/math.ts` `computeTotals` discounts the base first and charges GST on the discounted taxable value for flagged rows; totals reconcile `subtotal + GST − discount = payable`.
  - `priceRowView` shows the base list price (₹9,000), GST on discounted taxable value (₹1,458), final ₹9,558/-, struck no-discount total (₹10,620), 10% OFF and `You save 900/-`.
- **Live DB**: updated `tss-single-2yr`, `tss-multi-2yr`, `tss-auditor-2yr` with new base/discount/payable and `discountBeforeGst: true`.
- **TSS page copy**: pricing subtitle/footer now states that on 2-year plans the 10% discount is applied to the base price first, then 18% GST is added.
- **Nested admin repo (`sarvadnya-advanced/`)**: hand-ported `discountBeforeGst` support to `lib/prices-catalog.mjs`, `lib/prices-catalog.d.mts`, `lib/prices.ts`, `lib/prices-server.ts`, and added the checkbox to `app/admin/prices/page.tsx`; also synced module priced rows and TSS 2-year values so admin validation/fallback matches. Nested `npx tsc --noEmit` passed. (Nested repo had unrelated pre-existing uncommitted changes; left untouched and not pushed.)

## 5. Verification

- Root `npm run typecheck` — exit 0.
- Root `npm run build` — exit 0 after TSS changes (203 static pages, `/pay` + `/pay/receipt` dynamic, `/api/pay/create` + `/api/pay/verify` dynamic, `/modules/[slug]` built, `/services/tss` built).
- Tests: `test:cart` 31/31 · `test:payments-gateway` 34/34 (includes new payment-link signature/amount helper tests + route static guards) · `test:payments` 45/45 · `test:order-status` 38/38 · `test:dates` 9/9 · `test:seo` 18/18 · `test:news-verify` 39/0 · `test:draft-contact` 23/23 · `test:referral` 19/19 · `test:ratings` 18/18 · `check:modules` 140/140.
- Guards: `check:h1` PASS · `check:alt` PASS · `check:seo` PASS · `check:schema` PASS · `check:demo` PASS · `security:check` ALL PASSED · `test:security-surface` PASS.
- Live API probe: `createPaymentLink()` with live keys created a ₹1 Payment Link with `callback_url=https://sarvadnyainfotech.com/pay/receipt`, then cancelled it (`plink_...` cancelled, callback confirmed); `fetchPaymentDetails('pay_invalid_id')` returned null. No money moved.
- Local production probe (`next start -p 3333`): `/pay` 200, `/pay/receipt` 200, `/modules/cf-agencies` 200 with `Buy Now` in hero, `/modules/logistics-transport` has no `Buy Now` (On request), `/api/prices` 200 with `source: 'mongo'` and 17 items, no trial row, TSS rows priced at 9,558 / 28,674 / 14,337 and `discountBeforeGst: true`; `/api/pay/verify` bad signature 400, `/api/pay/create` ₹0.50 400; a valid `POST /api/pay/create` (₹1, loopback `persisted:false`) returned 200 with a Razorpay short URL, then cancelled via API (`callback_url` confirmed `/pay/receipt`).
- Live DB state: 17 `prices` docs; trial removed; five modules priced; three TSS 2-year rows updated; existing product rows untouched.
- Nested `npx tsc --noEmit` — exit 0.

Docs: this file, `docs/HISTORY.md` index row, `daily logs/2027-01-02.md`, `daily logs/excel logs.csv` row. Pushed to root `origin`.
