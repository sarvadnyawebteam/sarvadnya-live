import { seoMetadata } from "@/lib/seo";

// CHANGE: 2026-08-27 — Next.js forbids metadata exports from Client Components,
// so per-route metadata lives in this colocated server layout.
// CHANGE: 2026-08-27 — SEO metadata for AI/search indexing.
// CHANGE: 2026-10-29 — action-first title + tightened description for CTR (impressions without clicks).
// CHANGE: 2027-01-02 — GSC 28d: /products/tallydrive 95 impressions, 0 clicks, position 9.9;
// the product name is what people type ("tallydrive", "tally drive"), so it now leads.
export const metadata = seoMetadata({
  title: "TallyDrive Cloud Backup for Tally",
  description: "TallyDrive backs up your TallyPrime data and local files to an AES-256 encrypted cloud vault, with 1-click restore.",
  path: "/products/tallydrive",
  keywords: ["tallydrive", "tally backup", "tally cloud backup", "tally data recovery", "encrypted backup"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
