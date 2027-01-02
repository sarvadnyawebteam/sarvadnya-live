import { seoMetadata } from "@/lib/seo";

// CHANGE: 2026-08-27 — Next.js forbids metadata exports from Client Components,
// so per-route metadata lives in this colocated server layout.
// CHANGE: 2026-08-27 — SEO metadata for AI/search indexing.
// CHANGE: 2026-10-29 — action-first title + tightened description for CTR (impressions without clicks).
// CHANGE: 2026-11-03 — GSC 28d: /products 115 impressions, 1 click, position 7.6. "Pick Your
// TallyPrime Edition" names no edition; the title now leads with the product names people
// compare ("tally prime silver", "tally gold", "tally server"). "Editions" keeps it textually
// distinct from the comparison post /news/tallyprime-silver-gold-server-difference.
// CHANGE: 2026-12-01 — owner: SEO title pass. Descriptive label -> action intent.
// CHANGE: 2027-01-02 — GSC 28d: /products 77 impressions, 0 clicks at position 2.6 (a
// top-3 ranking with no clicks is a snippet problem). The three edition names searchers
// compare now lead the title; "Compare TallyPrime Editions" is kept in the description.
export const metadata = seoMetadata({
  title: "TallyPrime Silver vs Gold vs Server",
  description: "Compare TallyPrime Silver, Gold and Server editions: users, multi-user access and the right fit.",
  path: "/products",
  keywords: ["tallyprime products", "tally silver", "tally gold", "tally server", "tallyprime pricing"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
