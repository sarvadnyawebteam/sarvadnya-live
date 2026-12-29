# 2026-12-29 — Module FAQ + AEO / question-answering pass

**Why:** follow-up to the module benefits copy refresh — owner asked to update the FAQ and
question-answering layer for AEO (answer engine optimization) as well.

**What changed**

- `lib/module-details.ts` — expanded every customized module FAQ list with direct,
  answer-first questions (all modules now 9-11 FAQs):
  - Container Handling: + who it is for, what a log sheet is, works inside TallyPrime.
  - Transport: + who it is for, owned/hired vehicles, export the annexure.
  - CFA: + who it is for, bill in USD/EUR (multi-currency formats).
  - Housing Society: + print bill with outstanding/interest, track interest any time,
    audit-ready reports (Form I / Form J).
  - Garment & Footwear: + who it is for, works inside TallyPrime, one-step cost/price/GST setup.
  - SalesMan / Agent: + which industries can use it, works inside TallyPrime.
  - Also made `ctaCopy.heading` optional in the `ModuleDetail` type because `ModuleCta`
    already defaults the demo heading (fixes the typecheck error introduced by the new
    per-module `ctaCopy` blocks).
- `app/(site)/modules/[slug]/page.tsx`
  - Emits `HowTo` JSON-LD via `howToJsonLd()` from the same visible three-step flow
    (no invented steps), alongside the existing `BreadcrumbList` and `FAQPage` JSON-LD.
  - FAQ section now has `id="faq"`, `aria-labelledby="module-faq-heading"`, heading
    "Frequently asked questions", eyebrow "FAQ · Quick answers" and a short answer-first
    intro. The visible FAQ list remains the exact array that feeds `FAQPage` JSON-LD.
- `public/llms.txt` — added a `## Customized modules` section with one-line benefit summaries
  and links for all six modules, plus `## Quick answers for buyers` (TallyPrime, JFM focus,
  demo contact, pricing note). Updated the Industry modules catalogue line.
- `lib/static-site-content.ts` — homepage FAQ "Do you offer customized Tally modules for
  specific industries?" rewritten answer-first with the six modules and one-software outcome.
- `scripts/module-pages-consistency-test.mjs` — added AEO guards:
  - every module has >= 8 FAQs, matching q/a counts, question-shaped (`?`), unique, and
    answers <= 80 words;
  - module page emits `FAQPage` from `detail.faqs` and `HowTo` from `detail.steps`, renders
    the visible FAQ q/a, and has the `#faq` anchor / labelled heading;
  - `public/llms.txt` lists every module URL.
  - Module-page assertions grew 112 -> 140.

**Verification**

- `npm run typecheck` — PASS (exit 0).
- `npm run check:modules` — PASS, 140/140 assertions.
- `npm run check:seo`, `check:schema`, `check:h1`, `check:alt` — PASS.
- `npm run test:sara-local` 53/53, `test:sara-catalog` 43/43, `test:sara-guard` 95/95,
  `test:seo-cta` 12/12, `test:seo` 18/18 — PASS.
- Deterministic remainder of `test:all` run individually — PASS: cart 32/32, order-status 38/38,
  dates 9/9, payments 45/45, payments-gateway 26/26, referral 19/19, ratings 18/18,
  draft-contact 23/23, careers-email 36/36.
- `npm run test:all` stops at `scripts/sara-test.mjs` (deployed-site chat tests):
  7 passed, 12 failed with HTTP 503 from the deployed `en.sarvadnyainfotech.com` chat API.
  Per AGENTS §6 that suite calls the deployed site and is not evidence about local code;
  every deterministic suite in the chain was run separately and passed.
- Not run: `next build` (no build requested).

**Not done deliberately**

- No live DB write/reseed; no push to nested admin repo; `public/version 7-2-1.png`
  (pre-existing untracked owner file) left untouched.
