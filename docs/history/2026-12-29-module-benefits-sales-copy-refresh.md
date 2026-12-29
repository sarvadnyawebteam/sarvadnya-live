# 2026-12-29 — Customized module pages: benefit-led sales copy refresh (JFM focus)

**Source:** owner WhatsApp update (S Sawant) with updated customer benefits for Container
Handling, Transport, CFA, Garment, Housing Society and Broker / Agent modules. JFM sales focus:
CFA, Transport, Container Handling, Housing.

**What changed**

- `lib/module-details.ts` — rewrote the landing-page copy for all six curated modules in simpler,
  sales-led language, echoing each benefit across hero, features, benefits cards, pillars, steps,
  FAQs and CTA:
  - **Container Handling** — one software for log sheets + accounting; add movements in Tally;
    one-screen movement report; auto-bill selected unbilled log sheets; PDF/Excel details;
    e-invoicing inside Tally; edit any log sheet before final billing.
  - **CFA** — job creation manual or Excel import; expenses and income linked to jobs; sales /
    reimbursable bills with auto-fetched expense amounts; GST-compliant e-invoice in own CFA
    format; invoice format choice (local multi-currency, local foreign currency, export foreign
    currency, export/SEZ with LUT/Bond details); Tax Invoice / Debit Note / Credit Note with job
    details; one-click job profitability; booked vs billed tracking before final bill.
  - **Housing Society** — member personal/share/mortgage/nomination details in one place; accurate
    interest tracking on pending payments; quick monthly/quarterly maintenance bills; bulk bill
    print/email with interest, due amount and last receipt details; transfer billing to new member
    while stopping old bill; audit-ready reports such as Form I and Form J from Tally.
  - **Transport** — one software for LR entry, transport billing and final accounting; add LR
    details in Tally with option to print LR; one-screen LR report; single-click billing for one
    or many LRs; ready transport bill print format in seconds; e-invoicing where applicable; edit
    any LR before final billing.
  - **Garment** — ready garments with multiple colour/size combinations; no manual stock-item
    creation; configure standard cost, selling price, GST, colour and size in one step; bill one
    piece or multiple combinations; bulk purchase entry saves time/errors; ready stock report to
    order what is falling short.
  - **SalesMan / Agent** — for businesses selling through agents/salesmen/brokers; configurable
    commission/incentive broker-wise or item-wise; track agent services billing through you;
    flexible calculation base per sale; auto-entry for commission with TDS deduction; accurate
    commission/incentive reports; agent-wise sales, commission and outstanding reports.
  - Added per-module `ctaCopy` (aside title + bullets) and refreshed section headings; kept all
    existing pricing, images, videos, galleries, simulator ids and FAQs structure. Meta titles
    stay <= 60 chars and meta descriptions <= 122 chars.
- `scripts/seed_modules.mjs` — synced `shortDescription`, `fullDescription`, `features` and
  `benefits` for the six modules so the modules DB/listing cards match after a reseed.
  **Note:** the live `modules` collection is not modified by this commit; the curated
  `/modules/<id>` pages read `lib/module-details.ts` directly. Re-seed or update via admin to
  refresh `/modules` listing cards.
- `lib/sara-catalog.mjs` — refreshed module `detail` and added matching keywords for Sara's
  recommendations and offline fallback.
- `lib/sara-topics.ts` — offline fallback module answers updated with the new benefits and deep
  links to each `/modules/<id>` page.
- `lib/tdl-catalog.mjs` — refreshed the module entries shown in `/shop?group=module` (CFA basic
  and advance, garment, housing, transport, container, salesman) with the same benefit language.
- `app/(site)/modules/ModulesPageClient.tsx` — hero subcopy now names the JFM focus segments and
  the one-software outcome.
- `app/(site)/modules/layout.tsx` — listing metadata description/keywords updated for the module
  focus (description kept within the 122-char base budget before the contact suffix).

**Verification**

Per single-turn mode, no lint/typecheck/build/dev server run. Syntax sanity only:
`node --check` on the three `.mjs` files and a TypeScript `transpileModule` parse check on
`lib/module-details.ts` and `lib/sara-topics.ts` (no typecheck). Module meta lengths checked
programmatically: all six shipped modules <= 60 title / <= 122 description.

**Not done deliberately**

- No live DB write/reseed (production data), no push.
- DMS page untouched; its existing `metaDescription` is 124 chars (pre-existing, not part of the
  six-module consistency contract).
