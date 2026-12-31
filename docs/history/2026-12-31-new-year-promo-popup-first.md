# 2026-12-31 — New Year promo popup pinned first; Christmas/Diwali creatives removed

## What changed

- Added the New Year popup creative as `public/promo-popup/new-year.webp` (2880×1440 WebP, copied from the owner-supplied `public/new year.webp`) and registered it as the first `PROMO_IMAGES` entry with `alwaysFirst: true`, linking to `/services/tss` (same seasonal treatment used for the Christmas banner).
- Restored pinned-first carousel support in `lib/promo-popup.ts` and `app/components/PromoPopup.tsx`: `pinnedPromoIndexes()` + `shufflePromoOrder(..., pinned)` keep pinned slides first in source order and shuffle the remaining slides behind them; the `<head>` preload script now preloads the pinned first slide when present, so preload URL and first visible slide stay aligned.
- Removed Christmas/Diwali seasonal popup creatives from the rotation: Christmas (`/promo-popup/christmas.webp`) was removed from `PROMO_IMAGES` (file kept only in history/context was not referenced by code; the unused seasonal creative file was deleted) and no Diwali creative existed in the popup rotation; unreferenced root Diwali creative files (`public/diwali.png`, `public/diwali template 2026.png`) were removed.
- Updated `public/promo-popup/README.md` to document the New Year first slide and mark Christmas as not in rotation.

## Why

- Owner request: "added a new year creatie, apply it similar to christmas one we did , always first and remove diwali and chriustmaas createives if exist".

## Files

- `lib/promo-popup.ts` — New Year slide, `alwaysFirst` support, pinned preload/order logic.
- `app/components/PromoPopup.tsx` — uses pinned indexes when selecting the first slide/order.
- `public/promo-popup/new-year.webp` — New Year popup artwork used by the carousel.
- `public/promo-popup/README.md` — rotation documentation updated.
- `public/promo-popup/christmas.webp` — removed (seasonal creative no longer used).
- `public/diwali.png`, `public/diwali template 2026.png` — removed (unreferenced seasonal creatives).

## Verification

- Not run (owner asked for direct code change + documentation + push; AGENTS working mode says no build/lint/test unless explicitly requested).
- Static sanity: checked `PROMO_IMAGES` references resolve to existing public files; no remaining `christmas.webp`/`diwali` references in `app/`, `lib/`, or `scripts/`.
