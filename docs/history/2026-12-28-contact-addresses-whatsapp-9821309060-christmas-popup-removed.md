# 2026-12-28 — Contact addresses (Regd + Curr), WhatsApp number 9821309060, Christmas popup removed

Back to [docs/HISTORY.md](../HISTORY.md).

**Owner request:** *"visit ouroffice in contact , make current kukreja center addres as regd address , and add curr address as : Shop no: 10B , Kukreja Center , Plot No:13 , Sector 11, CBD Belapur , Navi Mumbai 400 614, whatsapp number update to 9821309060 and remove christmas popup and back to previous bnormal randomised contentn , docuemtn and commt"*

## 1. Contact page — "Visit our office" now shows two labelled addresses

`app/(site)/contact/page.tsx` renders the two-address layout already used by the email
signature (2026-11-25):

| Label | Address |
| :--- | :--- |
| **Regd. Address** | Existing `settings.office_address` / canonical fallback: `73, Vindhya Commercial Premises, Sector - 11, Plot No - 1, CBD Belapur, Mumbai, Maharashtra` |
| **Curr. Address** | `Shop no: 10B, Kukreja Center, Plot No:13, Sector 11, CBD Belapur, Navi Mumbai 400 614` |

The map and the rest of the contact page are unchanged. Only the "Visit our office"
block was edited (the owner said "visit our office in contact").

**Follow-up (same day):** owner asked to put **Curr. Address on top**, **Regd. Address
below**, and remove the phone/email links from the "Our Location" card while keeping
them elsewhere (they remain in the contact band at the top of the page). The card now
shows Curr. Address first, Regd. Address second, then the map.

## 2. WhatsApp number moved to `9821309060`

Canonical values:

| Context | Value |
| :--- | :--- |
| Stored setting / env | `9821309060` (10 digits) |
| Click-to-chat | `https://wa.me/919821309060` |
| Display | `+91 98213 09060` |

Changed active sources:

- Env: `.env.example` (`NEXT_PUBLIC_WHATSAPP_PHONE=9821309060`) and local `.env`.
- App fallbacks/settings: `lib/static-site-content.ts`, `lib/site-settings.ts`,
  `lib/social-links.ts`, `app/api/settings/route.ts`, `app/components/Footer.tsx`.
- UI: `app/(site)/contact/page.tsx`, `app/(site)/modules/ModulesPageClient.tsx`,
  `app/(site)/services/mobile-app-biz/download/page.tsx`,
  `app/components/modules/ModuleCta.tsx` (the now-duplicate second phone button was
  removed because both buttons resolve to 9821309060).
- Email templates: `email-templates/email-signature.html` (WhatsApp row + WhatsApp
  social icon), `diwali-email.html`, `license-expiry-email.html`,
  `license-expiry-email-copy-paste.html`; `email-templates/README.md` updated.
  The signature's **Mobile** row remains the owner's 2026-12-05 number
  `+91 97693 59060`; only the WhatsApp row/social link moved.
- Seed copy: `scripts/seed_news.mjs` and `lib/celebrations-instagram.ts` now use
  `+91 98213 09060` in every CTA.
- Brochures: six PDFs under `public/brochures/` patched in place with same-length
  replacements (`93210 28664` → `98213 09060`, `919321028664` → `919821309060`,
  `9321028664` → `9821309060`), so visible text, links, accessibility structure tags
  and PDF metadata all carry the new number (`cfa-module-brochure.pdf` already had
  only 98213 09060).
- Live DB: new idempotent `scripts/migrate-whatsapp-9821309060.mjs` (dry-run by
  default, `--apply` to write) updated `settings.NEXT_PUBLIC_WHATSAPP_PHONE`, 10
  `news` documents, 1 `learning_content` document and 8 `celebrations` documents;
  a follow-up dry run reports 0 remaining changes.

## 3. Christmas promo popup removed — normal randomised rotation restored

The 2026-12-23 changes in commit `1746859` were reverted:

- `lib/promo-popup.ts`: removed the Christmas entry from `PROMO_IMAGES`, removed the
  temporary `alwaysFirst` field and `pinnedPromoIndexes()` helper, restored the plain
  `shufflePromoOrder(count, start, random)` and the random + last-visit-skip preload
  script. Every visit is again a random slide (never the previous visit's first).
- `app/components/PromoPopup.tsx`: restored the pre-Christmas random start; no pinned
  index handling.
- `public/promo-popup/README.md`: Christmas banner documented as not in the rotation
  since 2026-12-28; artwork `public/promo-popup/christmas.webp` kept for future
  seasonal use (same treatment as the retired GSTR-3B artwork).
- All other carousel behaviour (7 s delay, 5 s auto-advance, 10 s auto-close,
  30 s / 10 s after manual navigation, no cooldown, /checkout + /demo skip) is
  unchanged.

## Verification

- Per the owner's single-turn mode, no lint/build/dev server was run for this change.
- Static grep: no retired `9321028664` / `93210 28664` / `919321028664` remains in
  active source, email templates, PDFs or seed content (only historical notes in
  `docs/`, `daily logs/`, `GEMINI.md`, the dated comment in `scripts/seed_news.mjs`,
  and the old→new replacement table in `scripts/migrate-whatsapp-9821309060.mjs`).
- `pdftotext` across all seven brochures reports only `+91 98213 09060`.
- DB migration dry-run after `--apply`: 0 items would update.
- Not pushed; commit only.
