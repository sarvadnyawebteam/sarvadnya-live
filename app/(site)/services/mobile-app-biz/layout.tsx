import { seoMetadata } from "@/lib/seo";

// CHANGE: 2026-08-27 — Next.js forbids metadata exports from Client Components,
// so per-route metadata lives in this colocated server layout.
// CHANGE: 2026-10-29 — action-first title + tightened description for CTR (impressions without clicks).
// CHANGE: 2026-12-31 — title/description aligned to the new headline and owner-confirmed features.
export const metadata = seoMetadata({
  title: "Access Your Tally Reports on Mobile",
  description: "Track, manage and sync your Tally data on the go — quotations, orders, collections, e-way bills and live reports.",
  path: "/services/mobile-app-biz",
  keywords: ["tally mobile app", "tally on mobile", "mobile tally", "e-way bill on mobile", "tally reports on mobile"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
