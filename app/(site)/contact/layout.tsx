import { seoMetadata } from "@/lib/seo";

// CHANGE: 2026-08-27 — Next.js forbids metadata exports from Client Components,
// so per-route metadata lives in this colocated server layout.
// CHANGE: 2026-08-27 — SEO metadata for AI/search indexing.
// CHANGE: 2026-10-29 — action-first title + tightened description for CTR (impressions without clicks).
// CHANGE: 2026-12-21 — description now names the CBD Belapur office alongside call/WhatsApp/form.
// CHANGE: 2027-01-02 — GSC 28d: /contact 169 impressions, 0 clicks, position 6.3; brand
// queries ("sarvadnya" 105 impressions, 0 clicks) were not answered by the action-only title.
// Lead with the brand + Contact so a brand searcher recognises the result; keep the CTA.
export const metadata = seoMetadata({
  title: "Contact Sarvadnya Infotech",
  description: "Call, WhatsApp or visit our CBD Belapur office for Tally pricing, TSS renewal or a custom module. Fast replies.",
  path: "/contact",
  keywords: ["contact sarvadnya", "tally support", "tally partner contact", "tally enquiry", "tally partner belapur"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
