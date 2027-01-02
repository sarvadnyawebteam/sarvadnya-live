# 2027-01-02 — GSC + GA4 + December report SEO/CTR pass (settings, titles, descriptions, live news/celebrations sync)

**Date:** 2027-01-02
**Area:** SEO settings + metadata only — `lib/seo.ts`, `app/(site)/layout.tsx`, Tally Insights (`lib/learn-tally-curriculum.ts`), news (`scripts/seed_news.mjs`, live `news` collection, `lib/static-site-content.ts`), celebrations (`lib/celebrations-instagram.ts`, live `celebrations` collection), static page layouts (`contact`, `cloud/tallycloudaccess`, `products`, `products/tallydrive`, `tools/tss-expiry-checker`), module meta (`lib/module-details.ts`).

## 1. Performance inputs (read-only, kept in `/home/sarvadnya/Downloads`)

- `sarvadnyainfotech.com-Performance-on-Search-2027-01-02.xlsx` — GSC, Web, last 28 days (2026-12-04 → 2026-12-31).
- `Reports_snapshot.csv` — GA4, 2026-12-05 → 2027-01-01.
- `Monthly_Report_December_2026_Brand_Growth.pdf` — December summary (Google 4–31 Dec).
- Nothing was copied into the repo or `public/`.

### GSC 28-day totals

- **363 clicks / 70,051 impressions, 0.52% CTR, avg position ~6.0** (+19% visits and +19% impressions vs November: 305 / 58,921).
- **Desktop:** 236 clicks / 34,396 imp (0.69% CTR, pos 5.05). **Mobile:** 126 / 35,469 (0.36% CTR, pos 7.05). **Tablet:** 1 / 186. Mobile is ~51% of impressions at roughly half the desktop CTR.
- **Translated results:** 22 clicks / 8,322 imp (0.26% CTR, pos 5.17) — ~12% of all impressions are translated results, which explains part of the Hinglish-query volume.
- **Countries:** India 352 / 66,658 (0.53%); UAE 3 / 495; US 2 / 796; Nepal 1 / 181; Bangladesh 0 / 164.

### Top pages by impressions (CTR problem pages)

| Page | Imp | Clicks | CTR | Pos |
| :--- | ---: | ---: | ---: | ---: |
| `/tally-insights/shortcuts-cheat-sheet/tally-prime-shortcuts-complete-list` | 27,698 | 94 | 0.34% | 6.27 |
| `/tally-insights/vouchers-contra/vouchers-types-contra` | 14,435 | 39 | 0.27% | 5.40 |
| `/news/how-to-lock-data-in-tallyprime` | 2,773 | 42 | 1.51% | 2.97 |
| `/tally-insights/company-masters/masters-ledgers-groups` | 2,398 | 9 | 0.38% | 6.42 |
| `/tally-insights/tallyprime-releases/tallyprime-7-2-1-release-notes` | 2,218 | 17 | 0.77% | 5.45 |
| `/tally-insights/gst-compliance/tally-gst` | 1,892 | 4 | 0.21% | 6.58 |
| `/news/how-to-add-gst-number-in-tally-erp-9` | 1,738 | 5 | 0.29% | 5.45 |
| `/tally-insights/shortcuts-cheat-sheet/erp9-shortcut-keys-faster-data-entry` | 1,693 | 4 | 0.24% | 7.37 |
| `/tally-insights/fundamentals-version-transitions/tally-erp9-vs-tally-prime` | 1,538 | 2 | 0.13% | 5.64 |
| `/tally-insights/cost-centres/cost-centre-in-tally` | 1,476 | 0 | 0.00% | 6.49 |
| `/tally-insights/company-masters/how-to-create-company-in-tally` | 1,153 | 0 | 0.00% | 6.88 |
| `/news/tally-tss-expiry-meaning` | 727 | 1 | 0.14% | 5.28 |
| `/tally-insights/fundamentals-version-transitions/latest-version-of-tally-prime` | 632 | 1 | 0.16% | 8.76 |
| `/news/how-to-check-tss-expiry-date-tallyprime` | 600 | 1 | 0.17% | 3.59 |
| `/tools/tss-expiry-checker` | 510 | 0 | 0.00% | 6.13 |
| `/cloud/tallycloudaccess` | 341 | 2 | 0.59% | 7.62 |
| `/news/tally-cloud-access` | 311 | 2 | 0.64% | 9.09 |
| `/celebrations/how-to-export-tallyprime-invoice-as-pdf` | 285 | 0 | 0.00% | 4.20 |
| `/tally-insights/tallyprime-releases/tallyprime-edit-log-vs-regular-tallyprime` | 282 | 1 | 0.35% | 4.13 |
| `/news/document-management-system-for-tally` | 239 | 1 | 0.42% | 6.33 |
| `/tally-insights/bank-reconciliation/how-to-record-bank-reconciliation-in-tally` | 230 | 0 | 0.00% | 8.04 |
| `/news/what-is-tally-capital` | 175 | 0 | 0.00% | 7.59 |
| `/contact` | 169 | 0 | 0.00% | 6.28 |
| `/products` | 77 | 0 | 0.00% | 2.60 |
| `/products/tallydrive` | 95 | 0 | 0.00% | 9.88 |

### Top queries (head terms)

- `tally shortcut keys` 787 imp / 1 click / pos 3.25; `tally function keys` 203 / 0 / 4.24; `tally short cut keys` 202 / 0 / 6.05; `tally prime shortcut keys` 152 / 1 / 4.75; `tally prime shortcut keys list pdf` 212 / 3 / 9.00; `tally calculator shortcut` 161 / 0 / 9.34; `sales voucher shortcut key` 93 / 0 / 9.52; `credit note shortcut key in tally prime` 113 / 0 / 10.28.
- `types of voucher in tally` 131 / 1 / 7.75; `vouchers in tally` 98 / 0 / 7.93; `types of vouchers in tally` 83 / 2 / 5.89; `tally voucher types` 59 / 0 / 5.63; `tally vouchers list` 72 / 2 / 5.32; Hinglish `voucher kitne prakar ke hote hain` 77 / 0 / 5.40.
- `tally prime 7.2.1` 243 / 0 / 8.30; `tally 7.2.1` 208 / 1 / 6.81; `tally prime 7.2` 140 / 0 / 8.56; `tally prime 7.2.1 features` 51 / 3 / 4.88.
- `tss verify` 162 / 0 / 5.48; `tss full form` 42 / 0 / 9.79; `verify tss` 28 / 0 / 5.36.
- `tallycloudaccess` 137 / 0 / **2.75** (exact product name at position 2.75, 0 clicks).
- `sarvadnya` 105 / 0 / 7.60 vs `sarvadnya technologies` 43 / 7 / 2.77 and `sarvadnya infotech llp` 28 / 7 / 1.04.
- GST number cluster: `how to add gst number in tally prime` 20 / 0 / 4.15; `how to change gst number in tally prime` 18 / 0 / 4.72; `tally me gst kaise lagaye` 16 / 0 / 10.62; `gst number not showing in tally invoice` 12 / 0 / 6.42.
- Edit log cluster: `tally prime vs tally prime edit log` 21 / 0 / 4.76; `difference between tally prime and tally prime edit log` 19 / 0 / 5.32; `tally edit log vs tally prime` 15 / 0 / 4.40.
- Hinglish comparison cluster: `tally or tally prime me kya antar hai` 43 + 4 variants ≈ 142 imp / 0 clicks.

### GA4 (Dec 5 – Jan 1)

- 780 active users (774 new), 3,621 events, avg engagement 43.7 s.
- Sources: google/organic 367 users (427 sessions), direct 341 (395), bing 19, ChatGPT 9, Gemini 4, Perplexity 1, Instagram 8, Facebook 6, LinkedIn 2.
- Top titles: homepage 277 views / 193 users; shortcut list 57 / 52; "Tally Prime Shortcut Keys (F1-F12)" 47 / 42; lock data 41 / 34; 7.2.1 release notes 38 / 33; careers 37 / 14; contact 34 / 28; compare editions 31 / 20; housing module 31 / 26; attach documents 30 / 26; voucher types 30 / 26.
- December report: Google visits 363 (+19%), impressions 70,051 (+19%); pages that grew: shortcut keys guide 52→94, homepage 46→51, voucher types 31→39.

### Diagnosis

1. **Snippet fit:** mobile CTR is half desktop CTR, and many high-impression news descriptions were 161–185 chars (truncated on mobile) — trimmed to ≤160 with the answer in the first line.
2. **Query wording mismatch:** several titles used a different spelling/order than the query (`tally shortcut keys` vs "Tally Prime Shortcut Keys List"; `tallycloudaccess` only in description; `tss full form` absent from title; `document management system` absent; `tally capital` one-word).
3. **Cannibalisation:** TallyPrime GST-number queries were landing on the ERP 9 news post; the TallyPrime GST lesson now leads that cluster.
4. **Title budget:** three news/celebration titles exceeded 35 chars + 25-char brand suffix (62–68 chars).

## 2. Changes

### Global SEO settings

- `lib/seo.ts`: `SITE_KEYWORDS` adds `Tally shortcut keys`, `Tally prime shortcut keys`, `types of vouchers in tally`, `TallyCloudAccess`, `TSS verify`, `TallyPrime Edit Log`. `SITE_DESCRIPTION` names `TallyPrime 7.2.1`.
- `app/(site)/layout.tsx`: default description names `TallyPrime 7.2.1`.

### Tally Insights lessons (`lib/learn-tally-curriculum.ts`)

| Lesson | New `seoTitle` (total incl. brand) | Description change |
| :--- | :--- | :--- |
| `tally-prime-shortcuts-complete-list` | `Tally Shortcut Keys List (F1-F12)` (58) | 148 chars; F1-F12, F4-F9, Alt+F5/F6 debit & credit note, Alt+G, Ctrl+N, PDF |
| `vouchers-types-contra` | `Types of Vouchers in Tally (List)` (58) | "Types of vouchers in Tally list…" (160) |
| `masters-ledgers-groups` | unchanged | "shortcut keys" + Alt+C/Alt+G/Ctrl+Enter (159) |
| `tally-gst` | `GST Number in Tally Prime & GSTR-3B` (60) | "How to add or change GST number…" (150) |
| `tally-erp9-vs-tally-prime` | unchanged | adds "which is better" (152) |
| `cost-centre-in-tally` | unchanged | "what it is", enable/create/allocate (157) |
| `how-to-create-company-in-tally` | unchanged | names shortcut Alt+K (155) |
| `latest-version-of-tally-prime` | `TallyPrime 7.2 Features & Upgrade` (58) | "features and release notes" (160) |
| `tallyprime-7-2-1-release-notes` | `TallyPrime 7.2.1: What's New` (53) | release date & features (157) |
| `tss-licensing-upgrades-cloud` | `TSS Full Form & Tally Licence Guide` (60) | unchanged (157) |
| `tallyprime-edit-log-vs-regular-tallyprime` | `TallyPrime vs Edit Log: Difference` (59) | opens "Difference between…" (154) |
| `erp9-shortcut-keys-faster-data-entry` | unchanged | "shortcut keys list" wording (156) |

- `app/(site)/tally-insights/[section]/[lesson]/page.tsx`: `dateModified` 2026-12-19 → 2027-01-02.

### News (`scripts/seed_news.mjs` + live DB + ticker snapshot)

`node scripts/seed_news.mjs` → **10 updated, 17 unchanged, 0 inserted, 0 removed; 27 total**.

| Slug | Change |
| :--- | :--- |
| `tally-tss-expiry-meaning` | description 169 → 159 (mobile trim) |
| `how-to-check-tss-expiry-date-tallyprime` | `seoTitle` 37 → `Check TSS Expiry Date in TallyPrime` (35 + 25 = 60) |
| `tally-cloud-access` | description 164 → 148 |
| `how-to-lock-data-in-tallyprime` | description 185 → 159 |
| `how-to-add-gst-number-in-tally-erp-9` | description 146 → 140 ("add or change", Ctrl+A) |
| `what-is-tally-capital` | `seoTitle` → `What Is Tally Capital?`; description 172 → 159 |
| `document-management-system-for-tally` | `seoTitle` → `Tally Document Management System`; description 161 → 153 |
| `tally-prime-rental-vs-perpetual-licence` | description 165 → 157 |
| `tallyprime-silver-gold-server-difference` | `seoTitle` → `Silver, Gold or Server TallyPrime?`; description 169 → 160 |
| `bank-statement-import-tallyprime` | `seoTitle` 43 → `Import Bank Statement in TallyPrime` (35 + 25 = 60) |
| `tally-partner-mumbai` (retired seed) | description trimmed 172 → 146; not live (in `REMOVED_NEWS_SLUGS`) |

- `lib/static-site-content.ts`: ticker descriptions synced for the six ticker slugs whose description changed (titles unchanged, so `test:news-verify` parity holds).

### Celebrations (`lib/celebrations-instagram.ts` + live DB)

- `how-to-export-tallyprime-invoice-as-pdf`: `seoDescription` now opens "Save or export…" (135 chars).
- `tallyprime-7-2-1-rcm-e-invoicing-2027-instagram`: `seoTitle` 36 → `TallyPrime 7.2.1 RCM e-Invoicing` (32 + 25 = 57).
- Targeted live `$set` of `seoTitle`/`seoDescription` on the two `celebrations` docs (matched 1 / modified 1 each); existing seed script stays insert-only so admin edits are not overwritten.

### Static pages & module meta

- `/contact`: title `Contact Sarvadnya Infotech` (51); description 111 + suffix.
- `/cloud/tallycloudaccess`: title `TallyCloudAccess on AWS & Oracle` (57); description opens both spellings (118 + suffix).
- `/tools/tss-expiry-checker`: description opens "Free TSS verify tool…" (147, contact suffix off).
- `/products`: title `TallyPrime Silver vs Gold vs Server` (60).
- `/products/tallydrive`: title `TallyDrive Cloud Backup for Tally` (58).
- `lib/module-details.ts`: Housing Society `metaTitle` → `Housing Society Module for Tally` (raw 34, 59 with brand); description unchanged.

## 3. Verification

- `npm run check:seo` — **PASS** (57 `seoMetadata()` calls; titles, canonical paths, plumbing, noindex OK; 0 warnings).
- `npm run check:schema` — **PASS**.
- `npm run check:h1` — **PASS** (194 `.tsx` files, 66 H1s).
- `node scripts/module-pages-consistency-test.mjs` — **PASS: 140/140 assertions**.
- `node scripts/news-seed-verify.mjs` (live DB) — **39 passed / 0 failed**.
- `node scripts/seed_news.mjs` — 10 updated / 17 skipped / 27 total; live celebrations metadata updated for 2 slugs.
- No build / dev server run (single-pass mode; only the explicitly requested SEO check + guards above).

## 4. Pending / monitor

- GSC: re-check CTR and mobile CTR after recrawl; monitor `tally shortcut keys`, `types of voucher in tally`, `tally prime 7.2.1`, `tss verify`, `tallycloudaccess` and the GST-number cluster.
- Legacy `http://sarvadnyainfotech.com/` still shows 424 impressions / 19 clicks in GSC (redirect already in `middleware.ts`; recrawl pending).
- Translated/Hinglish results (8,322 imp, 22 clicks) are a Google SERP feature — the Hinglish wording was added only where the page already answers the question (cost centre / ERP 9 vs Prime descriptions), not as translated body copy.

## Files

- `lib/seo.ts`, `app/(site)/layout.tsx`
- `lib/learn-tally-curriculum.ts`, `app/(site)/tally-insights/[section]/[lesson]/page.tsx`
- `scripts/seed_news.mjs`, `lib/static-site-content.ts`
- `lib/celebrations-instagram.ts`
- `app/(site)/contact/layout.tsx`, `app/(site)/cloud/tallycloudaccess/layout.tsx`, `app/(site)/tools/tss-expiry-checker/page.tsx`, `app/(site)/products/layout.tsx`, `app/(site)/products/tallydrive/layout.tsx`
- `lib/module-details.ts`
- `docs/history/2027-01-02-gsc-ga4-seo-ctr-pass.md`, `docs/HISTORY.md`, `daily logs/2027-01-02.md`, `daily logs/excel logs.csv`
