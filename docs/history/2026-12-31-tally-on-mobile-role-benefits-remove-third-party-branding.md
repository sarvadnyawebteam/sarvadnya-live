# 2026-12-31 — Tally on Mobile: role-benefit copy + remove third-party branding

## What changed

- Kept the **Tally on Mobile** product name/title everywhere (owner instruction), but rewrote the main page presentation around customer benefits by role instead of feature jargon:
  - Hero H1: "View Your Tally Reports on Your Mobile".
  - Feature section heading: "What You and Your Team Can Do with Tally on Mobile".
  - New "Who Benefits from Tally on Mobile?" section with Business Owner, Sales Team and Accounts Team cards, plus a controlled-access line.
  - All claims kept to what the page already supported (orders, receipts, invoices, reports, outstanding, limited access); no unverified e-way bill / e-invoice / quotation claims added.
- Removed third-party app branding (`Biz Analyst` / `BizAnalyst` / `By Khatabook`) from user-facing surfaces:
  - Site search static results: merged duplicate entries, now one "Tally on Mobile" result with a benefit description.
  - Find-solution recommendation label: "Tally on Mobile".
  - Sara catalogue label/detail/keywords and Sara offline topic reply.
  - Home "Certified Industry Partners" row: removed the Biz Analyst tile; mobile star layout adjusted from 2-1-2 to 2-1-1 (4 partners), desktop row remains evenly spread.
  - Email signature: replaced the Biz Analyst / By Khatabook logo with a neutral phone icon `public/email-signature/tally-on-mobile.png`; old `bizanalyst.png` now also holds the neutral icon so already-sent signatures update.
  - Download page: removed the desktop connector screenshots (they showed the third-party name in the window title bar and one a vendor email address); phone dashboard screenshot kept.
  - Main page: replaced the third-party "India's No.1 Tally on Mobile App" banner (`/biz.jpg`) with our own Tally on Mobile promo creative (`/promo-popup/8.webp`).
  - Removed unused branded assets: `public/PartnerBrands/BizAnalyst.png`, `public/biz.jpg`, `public/mobile-app/connector-email.png`, `connector-signup.png`, `add-company.png`, `sync-finish.png`.
- Updated `SITEMAP.md` wording for `/services/mobile-app-biz`.

## Why

- Manager feedback in the shared audio transcript: do not show third-party tool names or "by Khatabook" in creatives/website; focus on customer benefit ("what can I do from my mobile?") and role-wise value (owner, sales team, accounts team) with controlled access.
- Owner follow-up: keep the "Tally on Mobile" title as-is; apply the rest of the changes.

## Files

- `app/(site)/services/mobile-app-biz/page.tsx` — role-benefit copy, role section, clean image.
- `app/(site)/services/mobile-app-biz/download/page.tsx` — removed branded connector screenshots; grid handles text-only steps.
- `app/api/search/route.ts` — removed BizAnalyst search entry/description; deduplicated.
- `app/(site)/find-solution/page.tsx` — recommendation label.
- `lib/sara-catalog.mjs`, `lib/sara-topics.ts` — label/detail/topic wording.
- `lib/partners.ts`, `lib/static-site-content.ts`, `app/components/CertifiedPartners.tsx`, `lib/mongodb-utils.ts` — partner list/layout update.
- `email-templates/email-signature.html`, `public/email-signature/tally-on-mobile.png`, `public/email-signature/bizanalyst.png` — neutral icon.
- Deleted: `public/PartnerBrands/BizAnalyst.png`, `public/biz.jpg`, `public/mobile-app/connector-email.png`, `public/mobile-app/connector-signup.png`, `public/mobile-app/add-company.png`, `public/mobile-app/sync-finish.png`.
- `SITEMAP.md` — route description.

## Verification

- `npm run typecheck` — PASS.
- `npm run check:h1` — PASS.
- `npm run check:alt` — PASS.
- `npm run check:seo` — PASS.
- `npm run check:schema` — PASS.
- `npm run test:sara-local` — 53/53 PASS.
- `npm run test:sara-catalog` — 43/43 PASS.
- `npm run test:news-verify` — 39/0 PASS.
- No production build run (AGENTS working mode: targeted checks only unless requested).

## Follow-up (same day) — new headline, subheading and 6-feature list

- Updated the main page hero to the owner-supplied creative copy:
  - H1: "Access Your Business Reports from Tally on Your Mobile!"
  - Subheading: "Track, manage, and sync your business data on the go."
- Replaced the 8 feature cards with the 6 owner-listed features:
  - Quotations & Orders
  - Record Collections
  - E-Way Bill & E-Invoice
  - Follow-up Reminders
  - Team Access & Alerts
  - Live Business Reports
- Updated the role cards to match (e-way bill/e-invoice confirmed by owner; quotations/orders, collections, follow-ups, team access/alerts, live reports).
- Updated metadata in `app/(site)/services/mobile-app-biz/layout.tsx` and Sara catalogue/topic wording.
- Verification: same targeted suite re-run (typecheck, h1, alt, seo, schema, sara-local, sara-catalog, news-verify) — all pass.
