// CHANGE: 2026-10-02 — TypeScript declaration for lib/prices-catalog.mjs (SP-1 cart).
// WHY: TS cannot infer types for a .mjs import; this companion file (the same pattern as
// email-templates/email-autoreply.d.mts) types the pure-ESM catalogue for Next.js while the Node seed /
// test scripts import the .mjs directly.

export type PriceStatus = 'priced' | 'unpriced' | 'inactive';

export interface PriceItem {
  slug: string;
  name: string;
  category: string;
  validity?: string;
  /** Integer paise BEFORE GST and discounts. */
  basePaise: number;
  /** GST percent (0..100). Applied to base (or to base − discount when discountBeforeGst). */
  gstPct: number;
  /** Integer paise discount. By default taken off the (base + GST) figure; 0 for most rows. */
  discountPaise: number;
  /**
   * CHANGE: 2027-01-02 — TSS 2-year plans take the 10% discount off the BASE first, then
   * add 18% GST on the discounted taxable value (9,000 − 900 = 8,100 + 18% = 9,558).
   * Absent/false keeps the legacy base + GST − discount order (e.g. TallyPrime upgrade).
   */
  discountBeforeGst?: boolean;
  /** Derived payable: default base + GST − discount; flagged rows (base − discount) + GST. */
  payablePaise: number;
  /** Slugs of the Amazon-style "frequently paired" items offered by Buy Now. */
  pairsWith: string[];
  /** Addon ids from lib/addons.ts, suggested after an add. */
  addonSlugs: string[];
  /** Module slugs from the same catalogue, suggested after an add (not purchasable yet). */
  moduleSlugs: string[];
  priceStatus: PriceStatus;
  /** Marketing discount label shown next to the struck price, e.g. "10% OFF". */
  discountLabel?: string;
  sortOrder: number;
  updatedAt?: string | null;
}

export function computePayablePaise(basePaise: number, gstPct: number, discountPaise: number, discountBeforeGst?: boolean): number;
export const PRICES_FALLBACK: PriceItem[];
export function getFallbackPriceItem(slug: string): PriceItem | null;
export function isKnownSlug(slug: string): boolean;