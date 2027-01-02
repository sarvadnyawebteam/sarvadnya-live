import { hasEmbeddableVideo, type Module } from "./modules";

/**
 * CHANGE: 2026-11-02 — per-module landing-page content.
 *
 * WHY: /modules/[slug] needs more than the six DB fields on the module card. The rich
 * copy below is transcribed from the printed brochures in public/brochures/ — nothing here
 * is invented. Modules without a curated entry fall back to their DB record through
 * detailFromModule(), so every module gets a real page the moment it exists in the admin panel.
 *
 * CHANGE: 2026-11-03 — all six modules now have a curated entry, a data-driven hero flow,
 * gallery copy and a simulator id, so one page template renders six consistent pages.
 *
 * NOTE ON `videoUrl`: a curated entry may leave it empty. The page merges in the module's
 * database video when the curated value is empty or unusable (lib/modules.ts rejects the
 * `dQw4w9WgXcQ` placeholder), so the owner can publish a video from the admin panel without a
 * code change — it appears on the next build — and an empty string here is not "this module
 * has no video".
 */
// CHANGE: 2026-12-29 — refreshed benefit-led copy for the six customized modules
// (Container Handling, CFA, Housing Society, SalesMan/Agent, Transport, Garment) from the
// owner's JFM benefit update: simpler sales language, echoed benefits across sections,
// and SEO keywords/meta kept inside the 60/122-char module-page budgets.
// CHANGE: 2026-12-29 — AEO follow-up: expanded FAQs to 9-11 question-shaped, unique,
// direct answers per module (all <= 80 words) so FAQPage JSON-LD and answer engines can
// quote the same visible content.

export type ModuleScreen = "loadsheet" | "voucher" | "annexure";

export type ModulePillarIcon =
  | "truck"
  | "receipt"
  | "printer"
  | "briefcase"
  | "users"
  | "percent"
  | "shirt"
  | "building";

export type ModulePillar = {
  title: string;
  icon: ModulePillarIcon;
  points: string[];
  footerLabel: string;
  screen: ModuleScreen;
};

export type ModuleStep = {
  tag: string;
  title: string;
  body: string;
};

/** The interactive TallyPrime mock rendered at #simulator. */
export type ModuleSimulatorId = "container" | "cfa" | "society" | "agent" | "transport" | "garment";

export type ModuleGalleryItem = {
  src: string;
  alt: string;
  caption: string;
  /**
   * CHANGE: 2026-11-12 — native pixel size of the file.
   *
   * WHY: a single-image gallery used to sit in a fixed `aspect-[4/3]` box with `object-cover`,
   * so a wide photo (2816x1536) lost ~25% of its width to the crop even on a desktop that had
   * room for all of it. The page now derives the box from the real ratio, so the photo renders
   * uncropped at the width the section offers. Keep these numbers in sync with the file.
   */
  width?: number;
  height?: number;
};

/**
 * The "everyday headache → TallyPrime → output" band. Kept as data so every module gets
 * the same three-card layout with its own brochure wording.
 */
export type ModuleFlow = {
  inputTitle: string;
  inputs: string[];
  engine: string;
  outputTitle: string;
  outputs: string[];
};

export type ModuleDetail = {
  id: string;
  title: string;
  eyebrow: string;
  heroLead: string;
  suitedFor: string[];
  image: string;
  imageAlt: string;
  videoUrl: string;
  brochureUrl: string;
  shortDescription: string;
  fullDescription: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  features: string[];
  benefits: string[];
  pricing?: { label: string; price: string }[];
  pillars?: ModulePillar[];
  steps?: ModuleStep[];
  faqs?: { q: string; a: string }[];
  /** Problem / automation band. Rendered only when present. */
  problem?: { eyebrow: string; title: string; body: string };
  flow?: ModuleFlow;
  /** Section headings so no page hardcodes container-specific copy. */
  videoCopy?: { eyebrow: string; title: string; body: string };
  simulatorCopy?: { eyebrow: string; title: string; body: string };
  whatYouGetCopy?: { eyebrow: string; title: string };
  howItWorksCopy?: { eyebrow: string; title: string };
  benefitsCopy?: { eyebrow: string; title: string };
  galleryCopy?: { eyebrow: string; title: string };
  gallery?: ModuleGalleryItem[];
  /** Which interactive walkthrough to render. Omitted = no simulator section. */
  simulator?: ModuleSimulatorId;
  /**
   * CHANGE: 2026-11-16 — DMS has no walkthrough video yet. The page renders a visible
   * "coming soon" card instead of silently omitting the section, so the brochure page still
   * explains that a video is on the way. Remove this flag when a real videoUrl is supplied.
   */
  videoComingSoon?: boolean;
  /** CHANGE: 2026-11-16 — DMS "Attach at every level" groups (company, stock item, party, transaction). */
  attachGroups?: { title: string; items: string[] }[];
  /** CHANGE: 2026-11-16 — DMS "Who uses it" audience cards. */
  audiences?: { title: string; body: string }[];
  /** CHANGE: 2026-11-16 — optional CTA copy so a non-billing module does not reuse billing wording.
   *  CHANGE: 2026-12-29 — heading is optional: ModuleCta already defaults it, so modules can
   *  override only the aside title and bullets without repeating the demo heading. */
  ctaCopy?: { heading?: string; asideTitle: string; bullets: string[] };
};

const CONTAINER_HANDLING: ModuleDetail = {
  id: "container-handling",
  title: "Container Handling Module in TallyPrime",
  eyebrow: "TallyPrime Customization · Vertical Solution",
  heroLead:
    "One software for container log sheets and accounting. Record every container movement in TallyPrime, auto-bill the unbilled log sheets you select, get reports and PDF/Excel details, and raise e-invoices — all from one place.",
  suitedFor: [
    "Container transporters",
    "Logistics companies",
    "CFS & ICD operators",
    "Container yards & depots",
  ],
  image: "/contaner-mgt.jpg",
  imageAlt: "Container truck carrying a shipping container",
  videoUrl: "https://youtu.be/YqqtzzDL6o8",
  brochureUrl: "/brochures/container-handling-module-brochure.pdf",
  shortDescription: "Container log sheet billing, reports and e-invoicing in TallyPrime.",
  fullDescription:
    "Container handling runs on movement details and quick billing. This module keeps both inside TallyPrime: add container movements as they happen, pick the unbilled log sheets you want to bill, and generate invoices automatically. See every movement on one screen, get complete details in PDF or Excel, change any log sheet before final billing, and raise e-invoices easily because the plug-in works inside Tally itself. Log sheet handling and accounting stay in one software.",
  metaTitle: "Container Handling Module — Log Sheet Billing in TallyPrime",
  metaDescription:
    "Record container movements in TallyPrime, auto-bill unbilled log sheets, export PDF/Excel details and e-invoice easily.",
  keywords: [
    "container handling module",
    "container handling module in tallyprime",
    "tallyprime container module",
    "container handling tally",
    "container log sheet software",
    "log sheet billing tally",
    "container movement report tally",
    "container annexure billing",
    "cfs icd tally module",
    "tally logistics module",
    "container e invoicing tally",
    "bulk freight billing tally",
  ],
  features: [
    "Record container movement details directly in TallyPrime",
    "One-screen report of all container movements with required details",
    "Auto-bill selected unbilled log sheets — single party or bulk",
    "Get complete log sheet and billing details in PDF or Excel",
    "Easy e-invoicing inside Tally — the plug-in works with Tally itself",
    "Change details in any log sheet before final billing",
    "Print bills with annexure, or print/export the annexure alone",
    "Unbilled log sheet report shows exactly what is pending billing",
  ],
  benefits: [
    "One software for container log sheets and accounting — no double entry",
    "Just keep adding container movement details in Tally",
    "See every container movement with required details on one screen",
    "Auto-bill the unbilled log sheets you select — no manual invoice typing",
    "Get complete details in PDF or Excel whenever you need them",
    "E-invoicing made easy because the module runs inside Tally itself",
    "Full flexibility to edit any log sheet before final billing",
    "Every log sheet gets billed — nothing slips through",
  ],
  pricing: [
    { label: "Container Handling Module (invoice format not included)", price: "Rs. 18,000/-" },
  ],
  problem: {
    eyebrow: "The everyday headache",
    title: "Many container movements. Billing still done by hand.",
    body: "When movements sit in one register and invoices are prepared somewhere else, billing takes longer and unbilled log sheets get missed. This module keeps movement entry, auto-billing, reports and accounting together inside TallyPrime — one software for the whole container handling cycle.",
  },
  flow: {
    inputTitle: "Step A · Your filters",
    inputs: [
      "1 customer (party account)",
      "Period (date range)",
      "Container type (1x20, 2x20, 1x40)",
      "Movement type (Export, Import, Empty)",
    ],
    engine:
      "Picks up the matching unbilled log sheets, groups the rates and prepares the invoice — no manual re-entry.",
    outputTitle: "Step B · Instant output",
    outputs: [
      "Grouped by 1x20 / 2x20 / 1x40",
      "Bill with annexure, ready to print",
      "Movement report in PDF / Excel",
      "E-invoice inside TallyPrime",
    ],
  },
  videoCopy: {
    eyebrow: "See it in TallyPrime",
    title: "Your log sheets and bill, the way TallyPrime shows them",
    body: "Watch the module in action, then scroll down to click through the log sheet, freight bill and annexure yourself.",
  },
  simulatorCopy: {
    eyebrow: "Click through the module",
    title: "See it in TallyPrime",
    body: "Add a movement, filter by billed or unbilled, then auto-create a freight bill and open its annexure — the same screens the brochure shows.",
  },
  whatYouGetCopy: { eyebrow: "What you get", title: "From movement entry to final bill in one software" },
  howItWorksCopy: { eyebrow: "Automation for container businesses", title: "Add the movement. TallyPrime does the billing." },
  benefitsCopy: { eyebrow: "Business benefits", title: "Built for container teams that bill every day" },
  galleryCopy: { eyebrow: "On the ground", title: "Built around the container movement" },
  gallery: [
    {
      src: "/contaner-mgt.jpg",
      alt: "Container truck carrying a shipping container",
      width: 1920,
      height: 1280,
      caption: "One movement, one log sheet — vehicle, container and route together.",
    },
    {
      src: "/assets/images/1519003722824-194d4455a60c.jpg",
      alt: "Goods vehicle on a highway",
      width: 800,
      height: 530,
      caption: "Export, import and empty movements bill from the same register.",
    },
    {
      src: "/assets/images/1586528116311-ad8dd3c8310d.jpg",
      alt: "Cargo and shipping documentation",
      width: 800,
      height: 533,
      caption: "The annexure carries the container details behind every bill.",
    },
  ],
  pillars: [
    {
      title: "Log Sheet Entry",
      icon: "truck",
      points: [
        "Record vehicle, container, route, movement type and costs in one log sheet directly in TallyPrime.",
        "Change any log sheet detail before final billing — full flexibility when the movement changes.",
      ],
      footerLabel: "Movement details in one place",
      screen: "loadsheet",
    },
    {
      title: "Auto-Billing",
      icon: "receipt",
      points: [
        "Select unbilled log sheets and auto-create the invoice for one party or several.",
        "Bill by period, container type or movement type, and get complete details in PDF or Excel.",
      ],
      footerLabel: "Bulk billing in a click",
      screen: "voucher",
    },
    {
      title: "Reports & E-Invoicing",
      icon: "printer",
      points: [
        "One-screen report of all container movements with the required details.",
        "Unbilled log sheet report keeps pending billing visible, and e-invoicing runs inside Tally itself.",
      ],
      footerLabel: "Nothing unbilled, nothing missed",
      screen: "annexure",
    },
  ],
  steps: [
    {
      tag: "Log sheet entry",
      title: "Add the movement in Tally",
      body: "Enter vehicle, container, route and cost in one log sheet. Change it anytime before final billing.",
    },
    {
      tag: "Auto-billing",
      title: "Pick unbilled log sheets and bill",
      body: "Select the customer, period, container type or movement type. TallyPrime creates invoices from the matching unbilled log sheets.",
    },
    {
      tag: "Reports & e-invoice",
      title: "Print, export and e-invoice",
      body: "Print the bill with annexure, export complete details in PDF or Excel, and generate the e-invoice inside TallyPrime.",
    },
  ],
  faqs: [
    {
      q: "What does the Container Handling Module do in TallyPrime?",
      a: "It is one software for container log sheet handling and accounting. You record container movements as log sheets, auto-bill selected unbilled log sheets, view all movements on one screen, get complete details in PDF or Excel, and generate e-invoices inside TallyPrime.",
    },
    {
      q: "Can I use the same software for log sheets and accounting?",
      a: "Yes. The module works inside TallyPrime, so container movement details, freight bills, reports and regular accounting stay in the same software — no separate register or billing tool.",
    },
    {
      q: "How does auto-billing work for unbilled log sheets?",
      a: "You select the unbilled log sheets you want to bill — one party or several — and TallyPrime creates the invoice from those movements. The unbilled log sheet report shows what is still pending.",
    },
    {
      q: "Can I get a report of all container movements?",
      a: "Yes. One screen shows all container movements with the required details, and the auto-billing report lists only the unbilled log sheets.",
    },
    {
      q: "Can I get the details in PDF and Excel?",
      a: "Yes. Complete log sheet and billing details can be printed or exported in PDF and Excel, including the annexure with the bill or on its own.",
    },
    {
      q: "Can I change a log sheet before final billing?",
      a: "Yes. You have full flexibility to change details in any log sheet before final billing, so corrections do not hold up the invoice.",
    },
    {
      q: "Does the module support e-invoicing?",
      a: "Yes. Easy e-invoicing is built in because the plug-in works with Tally software itself. Talk to us about your TallyPrime edition and user setup before installation.",
    },
    {
      q: "Who is the Container Handling Module for?",
      a: "It is built for container transporters, logistics companies, CFS and ICD operators, and container yards or depots that record daily container movements and bill parties from log sheets.",
    },
    {
      q: "What is a log sheet in container handling?",
      a: "A log sheet records one container movement — vehicle, container, route, movement type and cost. The module stores each movement as a log sheet in TallyPrime and uses the unbilled ones to create freight invoices.",
    },
    {
      q: "Does the Container Handling Module work inside TallyPrime?",
      a: "Yes. The module is a TallyPrime customization, so log sheets, freight bills, movement reports, e-invoices and regular accounting all stay inside TallyPrime. Talk to us about your TallyPrime edition and user setup before installation.",
    },
  ],
  simulator: "container",
  ctaCopy: {
    asideTitle: "Bill every container movement from Tally",
    bullets: [
      "See log sheet entry and auto-billing live",
      "Get movement reports and annexure in PDF / Excel",
      "Free demo on your own workflow",
    ],
  },
};

const CFA_AGENCIES: ModuleDetail = {
  id: "cf-agencies",
  title: "CFA Module for TallyPrime",
  eyebrow: "TallyPrime Add-on · Clearing & Forwarding",
  heroLead:
    "One software for jobs, expenses, reimbursable billing and accounting. Create jobs manually or from Excel, connect every expense to its job, auto-fetch reimbursables into the bill, and print GST-ready CFA invoices in the format you choose.",
  suitedFor: [
    "Clearing & forwarding agencies",
    "Freight forwarders",
    "Customs brokers",
    "C&F agents",
  ],
  image: "/assets/images/1586528116311-ad8dd3c8310d.jpg",
  imageAlt: "Cargo and shipping documentation at a clearing and forwarding desk",
  videoUrl: "",
  brochureUrl: "/brochures/cfa-module-brochure.pdf",
  shortDescription: "Job billing, reimbursables and multi-currency CFA invoices in Tally.",
  fullDescription:
    "Clearing and forwarding means many jobs, many expenses and bills that must match. This module keeps job creation, expenses, income, billing and accounting in one place — TallyPrime. Create jobs manually or import them from Excel with all details. Connect expenses and income to the job, auto-fetch expenses with amounts into sales or reimbursable bills, and track expenses booked vs billed so corrections happen before the final bill. Choose the invoice format you need — local multi-currency, local in foreign currency, export in foreign currency, or export/SEZ with LUT/Bond details. Print Tax Invoice, Debit Note or Credit Note with selected job details, get GST-compliant e-invoices in your own CFA format, and check profitability of one job or all jobs in a single click.",
  metaTitle: "CFA Module for TallyPrime — Job & Reimbursable Billing",
  metaDescription:
    "Create jobs, connect expenses, auto-fetch reimbursables and print GST-ready CFA invoices in your format inside TallyPrime.",
  keywords: [
    "cfa module",
    "cfa module for tallyprime",
    "clearing and forwarding tally",
    "cfa billing software",
    "job work billing tally",
    "reimbursable billing",
    "multi currency invoice tally",
    "cfa e invoice irn",
    "export sez invoice tally",
    "lut bond invoice tally",
    "debit note credit note tally",
    "job profitability report tally",
  ],
  features: [
    "Create jobs with full details manually or import them from Excel",
    "Connect expenses and income to every job",
    "Make sales or reimbursable bills with auto-fetched expenses and amounts",
    "GST-compliant e-invoice in your own CFA format",
    "Choose the invoice format: local multi-currency, local foreign currency, export foreign currency, or export/SEZ with LUT/Bond details",
    "Print Tax Invoice, Debit Note and Credit Note with selected job details",
    "Analyze profitability of one job or all jobs in a single click",
    "Track expenses booked vs billed and correct them before the final bill",
    "Close single or multiple jobs after final billing",
  ],
  benefits: [
    "One software for job billing and accounting — no double work",
    "Easy job creation — enter details manually or import from Excel",
    "Expenses and income stay connected to the job",
    "Reimbursable bills auto-fetch expenses with amounts — nothing gets missed",
    "GST-compliant e-invoice in your own CFA format",
    "Choose the invoice format that fits — local, multi-currency, foreign currency or export/SEZ with LUT/Bond",
    "Print Tax Invoice, Debit Note or Credit Note with selected job details",
    "See job profitability in one click and fix booked vs billed before final billing",
  ],
  pricing: [{ label: "CFA Module", price: "Rs. 25,000/-" }],
  problem: {
    eyebrow: "The everyday headache",
    title: "Many jobs. Many expenses. Reimbursables that go missing.",
    body: "When job costs sit in spreadsheets and bills are raised somewhere else, reimbursables get missed and nobody knows which job made money. The module keeps the job, its expenses, its income and its invoice connected in TallyPrime, so you can bill accurately and check profit job by job.",
  },
  flow: {
    inputTitle: "Step A · Create the job",
    inputs: [
      "Job and party details — manual or Excel import",
      "Shipment and documentation details",
      "Expenses and income linked to the job",
    ],
    engine:
      "Keeps every expense and income attached to its job, auto-fetches reimbursable amounts into the bill, and tracks booked vs billed.",
    outputTitle: "Step B · Bill & review",
    outputs: [
      "Sales / reimbursable bill with auto-fetched expenses",
      "GST e-invoice in your CFA format",
      "Tax Invoice / Debit Note / Credit Note with job details",
      "Job-wise profitability in one click",
    ],
  },
  videoCopy: {
    eyebrow: "See it in TallyPrime",
    title: "From a job card to a closed, billed shipment",
    body: "The brochure walks through the job register, the CFA invoice and the profitability report. The click-through below follows the same three screens.",
  },
  simulatorCopy: {
    eyebrow: "Click through the module",
    title: "See it in TallyPrime",
    body: "Open a job, add its expenses, then bill it with the reimbursables filled in. Switch the currency and watch the invoice recalculate.",
  },
  whatYouGetCopy: { eyebrow: "What you get", title: "Jobs, expenses, bills and profit in one place" },
  howItWorksCopy: { eyebrow: "Simple by design", title: "Three steps. That's the whole job." },
  benefitsCopy: { eyebrow: "Why C&F teams choose Sarvadnya", title: "One software. Fewer misses. Better margins." },
  galleryCopy: { eyebrow: "On the ground", title: "Built around the C&F job" },
  gallery: [
    {
      src: "/assets/images/1586528116311-ad8dd3c8310d.jpg",
      alt: "Cargo and shipping documentation",
      width: 800,
      height: 533,
      caption: "Job documents, shipment details and expenses stay on one job record.",
    },
    {
      src: "/contaner-mgt.jpg",
      alt: "Container truck carrying a shipping container",
      width: 1920,
      height: 1280,
      caption: "Transport, labour, port and misc costs are logged as they happen.",
    },
    {
      src: "/assets/images/1519003722824-194d4455a60c.jpg",
      alt: "Goods vehicle on a highway",
      width: 800,
      height: 530,
      caption: "Reimbursables reach the invoice instead of sitting in a file.",
    },
  ],
  pillars: [
    {
      title: "Jobs",
      icon: "briefcase",
      points: [
        "Create jobs with all details manually or through Excel import — no retyping.",
        "Keep shipment and documentation details on the job, and connect every expense and income to it.",
      ],
      footerLabel: "Every job in one register",
      screen: "loadsheet",
    },
    {
      title: "Expenses & reimbursables",
      icon: "receipt",
      points: [
        "Auto-fetch expenses with amounts into sales or reimbursable bills.",
        "Track expenses booked vs billed and vice versa, so corrections happen before the final bill.",
      ],
      footerLabel: "Reimbursables never missed",
      screen: "voucher",
    },
    {
      title: "Billing & profit",
      icon: "printer",
      points: [
        "Choose the invoice format — local multi-currency, local foreign currency, export foreign currency, or export/SEZ with LUT/Bond details.",
        "Print Tax Invoice, Debit Note or Credit Note with job details, raise GST-compliant e-invoices in your CFA format, and check profitability of one or all jobs in one click.",
      ],
      footerLabel: "Job-wise profitability",
      screen: "annexure",
    },
  ],
  steps: [
    {
      tag: "Create the job",
      title: "Open the job",
      body: "Enter job and party details manually or import them from Excel. Every expense and income stays linked to that job.",
    },
    {
      tag: "Connect expenses",
      title: "Log costs and income",
      body: "Record expenses and income against the job, then auto-fetch expenses with amounts into the sales or reimbursable bill.",
    },
    {
      tag: "Bill, e-invoice & review",
      title: "Choose format and bill",
      body: "Pick the invoice format, print Tax Invoice, Debit Note or Credit Note with job details, raise the GST e-invoice in your CFA format, and review job profitability and booked vs billed before final billing.",
    },
  ],
  faqs: [
    {
      q: "What is the CFA Module for TallyPrime?",
      a: "It is one software for CFA job creation, expenses, reimbursable billing, GST e-invoicing and accounting inside TallyPrime. You can create jobs manually or import them from Excel, connect expenses and income to each job, and bill in your own CFA format.",
    },
    {
      q: "Can I create jobs manually and through Excel import?",
      a: "Yes. Jobs can be created with all details manually or imported from Excel, so an existing job list does not have to be retyped into TallyPrime.",
    },
    {
      q: "How do reimbursable expenses reach the invoice?",
      a: "Every expense is connected to the job. When you make a sales or reimbursable bill, the expenses and amounts are fetched automatically instead of being typed again.",
    },
    {
      q: "Which invoice formats can I choose?",
      a: "You can choose local invoice with multi-currency, local invoice in foreign currency, export invoice in foreign currency, or export/SEZ invoice with LUT/Bond details.",
    },
    {
      q: "Can I print Tax Invoice, Debit Note and Credit Note?",
      a: "Yes. Tax Invoice, Debit Note and Credit Note can all be printed with the selected job details.",
    },
    {
      q: "Does the module generate GST-compliant e-invoices?",
      a: "Yes. You can generate a GST-compliant e-invoice in your own CFA format, with the QR code and IRN generated by TallyPrime.",
    },
    {
      q: "How do I check job profitability and booked vs billed?",
      a: "Job profitability can be checked for one job or all jobs in a single click. The reports also show expenses booked vs billed and vice versa, so you can make corrections before the final bill.",
    },
    {
      q: "Can I close several jobs together?",
      a: "Yes. A single job or multiple jobs can be closed after final billing, and the open/closed job reports keep the status visible.",
    },
    {
      q: "Who is the CFA Module for?",
      a: "It is built for clearing and forwarding agencies, freight forwarders, customs brokers and C&F agents that manage jobs, expenses, reimbursable billing and accounting.",
    },
    {
      q: "Can I bill in USD or EUR?",
      a: "Yes. Multi-currency invoices are supported — choose local invoice with multi-currency, local invoice in foreign currency, or export invoice in foreign currency, with the exchange rate applied to the invoice.",
    },
  ],
  simulator: "cfa",
  ctaCopy: {
    asideTitle: "Jobs, reimbursables and profit in one software",
    bullets: [
      "See auto-fetched expenses in the bill",
      "Check job profitability in one click",
      "Free demo on your own workflow",
    ],
  },
};

const HOUSING_SOCIETIES: ModuleDetail = {
  id: "housing-societies",
  title: "Housing Society Module for TallyPrime",
  eyebrow: "TallyPrime Add-on · Housing Society",
  heroLead:
    "Keep every member's details, maintenance bills and interest in one place. Generate monthly or quarterly bills, print or email them in bulk, transfer billing to a new member, and get audit-ready reports like Form I and Form J from TallyPrime.",
  suitedFor: [
    "Housing societies",
    "Managing committees",
    "Commercial & mixed-use societies",
    "Society accountants",
  ],
  image: "/housing society.png",
  imageAlt: "Residential housing society building",
  videoUrl: "",
  brochureUrl: "/brochures/housing-society-module-brochure.pdf",
  shortDescription: "Member records, maintenance billing, interest and audit reports in Tally.",
  fullDescription:
    "Housing society work means member records, recurring bills and interest calculations every month. This module keeps all of it inside TallyPrime. Maintain each member's personal, share, mortgage and nomination details in one place. Generate monthly or quarterly maintenance bills quickly, track interest due on pending payments with high accuracy, and bulk print or email bills directly from Tally with interest, due amount and last receipt details. When a flat changes hands, shift billing to the new member and stop the old member's bill easily. Get audit-ready reports such as Form I and Form J from Tally itself, with GST handled as per the Society Act.",
  // CHANGE: 2027-01-02 — GSC 28d: "society module" 62 impressions, 0 clicks (position 8.8);
  // "tally housing society module free download" 17 impressions, 2 clicks. The exact
  // "society module" wording now leads the meta title; description unchanged.
  metaTitle: "Housing Society Module for Tally",
  metaDescription:
    "Manage member and share details, auto-bill maintenance, track interest and get audit-ready Form I/Form J reports in Tally.",
  keywords: [
    "housing society module",
    "housing society billing module tallyprime",
    "society maintenance billing",
    "society accounting software",
    "interest on delayed payment",
    "society member register",
    "maintenance bill software",
    "society bulk bill email tally",
    "form i form j society tally",
    "housing society audit reports tally",
  ],
  features: [
    "Keep members' personal, share, mortgage and nomination details in one place",
    "Track interest due on pending payments anytime with high accuracy",
    "Quick monthly or quarterly maintenance bill generation",
    "Bulk print or email bills directly from Tally with interest, due amount and last receipt details",
    "Shift billing to a new member while stopping the old member's bill",
    "Get audit-ready reports such as Form I and Form J from Tally itself",
    "Print bills with outstanding and interest details (with or without receipt)",
    "GST compliant as per the Society Act",
  ],
  benefits: [
    "All member details — personal, share, mortgage and nomination — in one place",
    "Interest due on pending payments is easy to track and highly accurate",
    "Monthly or quarterly maintenance bills are ready in quick steps",
    "Bulk print or email bills with interest, due amount and last receipt details",
    "Shift billing to the new member and stop the old member's bill easily",
    "Get audit-ready reports like Form I and Form J from Tally itself",
    "No more manual billing and interest maths every month",
    "GST compliant as per the Society Act; billing stops for transferred flats",
  ],
  pricing: [
    { label: "Housing Society Module (implementation charges extra)", price: "Rs. 18,000/-" },
  ],
  problem: {
    eyebrow: "The everyday headache",
    title: "70+ members. Every month. The same bills and interest maths by hand.",
    body: "Member details sit in one file, interest is worked out on a calculator for every late payer, and bills are prepared one by one. The module keeps the member record, charges, bills and interest together in TallyPrime, so monthly billing and audit reporting happen from one record.",
  },
  flow: {
    inputTitle: "Step A · Set it once",
    inputs: [
      "Premise and member details",
      "Share, mortgage and nomination details",
      "Maintenance charges and interest rate",
    ],
    engine:
      "Generates monthly or quarterly bills from the charges stored in each member record and calculates interest on pending payments.",
    outputTitle: "Step B · Every cycle",
    outputs: [
      "Bills with dues, interest and last receipt",
      "Bulk print or email to members",
      "Audit-ready Form I / Form J reports",
      "Collection and outstanding reports",
    ],
  },
  videoCopy: {
    eyebrow: "See it in TallyPrime",
    title: "One record for every member and flat",
    body: "The brochure shows the member register and the interest calculation. The click-through below follows the same screens with sample society data.",
  },
  simulatorCopy: {
    eyebrow: "Click through the module",
    title: "See it in TallyPrime",
    body: "Open a member, read the charge break-up, then change the interest rate or the days late and watch the interest recalculate.",
  },
  whatYouGetCopy: { eyebrow: "What you get", title: "Members, bills, interest and audit reports in one record" },
  howItWorksCopy: { eyebrow: "How it works", title: "Set charges once. Bill every cycle." },
  benefitsCopy: { eyebrow: "Why societies choose Sarvadnya", title: "Built for societies that outgrew spreadsheets" },
  galleryCopy: { eyebrow: "On the ground", title: "Built around the society office" },
  gallery: [
    {
      src: "/housing society.png",
      alt: "Residential housing society building",
      width: 2816,
      height: 1536,
      caption: "Every flat, member and charge sits in one TallyPrime record.",
    },
  ],
  pillars: [
    {
      title: "Member & premise",
      icon: "users",
      points: [
        "Keep personal, share, mortgage and nomination details for every member in one place.",
        "Premise, area, occupancy and member details stay in the same record.",
      ],
      footerLabel: "One record per member",
      screen: "loadsheet",
    },
    {
      title: "Auto billing",
      icon: "receipt",
      points: [
        "Generate monthly or quarterly maintenance bills quickly from the charges set once.",
        "Bulk print or email bills directly from Tally with interest, due amount and last receipt details.",
      ],
      footerLabel: "Bills without the maths",
      screen: "voucher",
    },
    {
      title: "Interest, transfer & audit",
      icon: "printer",
      points: [
        "Track interest due on pending payments at any time with high accuracy.",
        "Shift billing to a new member while stopping the old member's bill, and get audit-ready reports like Form I and Form J from Tally itself.",
      ],
      footerLabel: "Audit-ready from Tally",
      screen: "annexure",
    },
  ],
  steps: [
    {
      tag: "Set charges",
      title: "Enter the member once",
      body: "Store personal, share, mortgage and nomination details with the monthly charges in one member record.",
    },
    {
      tag: "Generate bills",
      title: "Create the cycle",
      body: "Generate monthly or quarterly maintenance bills quickly. Bulk print or email them with interest, due amount and last receipt details.",
    },
    {
      tag: "Track & report",
      title: "Interest, transfer and audit",
      body: "Track interest due on pending payments with accuracy, shift billing to a new member when needed, and pull audit-ready reports like Form I and Form J from Tally.",
    },
  ],
  faqs: [
    {
      q: "Which societies is this module meant for?",
      a: "It is built for housing societies, including societies with 70+ members, where preparing bills, working out interest and keeping registers by hand becomes difficult. Commercial and mixed-use societies bill shops and offices the same way as flats.",
    },
    {
      q: "What member details can I keep in one place?",
      a: "Personal details, share details, mortgage details and nomination details are kept against the member in one place, along with premise and occupancy details.",
    },
    {
      q: "How is interest on a late bill calculated?",
      a: "Interest is calculated on the pending amount for the number of days it is late, at the rate set for the member. The brochure's worked example uses Rs. 6,226 pending for 13 days at 21% a year, which comes to Rs. 47.",
    },
    {
      q: "Can I bulk print or email maintenance bills?",
      a: "Yes. Bills can be bulk printed or emailed directly from Tally with interest, due amount and last receipt details, with or without receipts.",
    },
    {
      q: "What happens when a flat is transferred?",
      a: "You can easily shift billing to the new member while stopping the old member's bill. The share, nomination, lien and mortgage details stay in the register.",
    },
    {
      q: "Does the module give audit-ready reports?",
      a: "Yes. Audit-ready reports such as Form I and Form J can be generated from Tally itself, along with member, share, nomination and mortgage registers.",
    },
    {
      q: "Does the society data stay in TallyPrime?",
      a: "Yes. Members are ledgers and bills are vouchers, so the society records and the accounts stay together in TallyPrime with no separate software to run.",
    },
    {
      q: "Is GST handled?",
      a: "Yes. GST is handled as per the Society Act.",
    },
    {
      q: "Can I print a bill with outstanding and interest?",
      a: "Yes. Bills can be printed with outstanding and interest details, with or without receipts, and can also be bulk printed or emailed directly from Tally with interest, due amount and last receipt details.",
    },
    {
      q: "Can I track interest due on pending payments at any time?",
      a: "Yes. Interest due on pending payments is calculated from the pending amount, the rate and the days late, so you can track it at any time with high accuracy.",
    },
    {
      q: "What audit-ready reports can I get from Tally?",
      a: "Audit-ready reports such as Form I and Form J can be generated from Tally itself, along with member, share, nomination, lien and mortgage registers and collection and outstanding reports.",
    },
  ],
  simulator: "society",
  ctaCopy: {
    asideTitle: "Maintenance bills and interest without the maths",
    bullets: [
      "See bulk bill print and email live",
      "Check interest tracking and Form I / Form J reports",
      "Free demo on your own workflow",
    ],
  },
};

const SALES_COMMISSION: ModuleDetail = {
  id: "sales-commission",
  title: "SalesMan / Agent Commission Module for TallyPrime",
  eyebrow: "TallyPrime Add-on · SalesMan / Agent",
  heroLead:
    "For businesses that sell through agents, salesmen or brokers. Set commission and incentives broker-wise or item-wise, choose the calculation base for each sale, auto-post commission entries with TDS, and see sales, commission and outstanding in ready reports.",
  suitedFor: [
    "Distributors",
    "Wholesalers",
    "Manufacturers selling through agents",
    "Broker-driven sales teams",
  ],
  image: "/assets/images/1554224155-6726b3ff858f.jpg",
  imageAlt: "Sales team reviewing orders and commission records",
  videoUrl: "",
  brochureUrl: "/brochures/salesman-agent-module-brochure.pdf",
  shortDescription: "Broker and agent commission, incentives, TDS and settlement in Tally.",
  fullDescription:
    "If agents, salesmen or brokers help sell your products or services, this module keeps their sales and payouts clear inside TallyPrime. Keep agent sales details with highly configurable commission and incentive rules — set them broker-wise or stock item-wise, and choose the calculation base for each sale. Track agent services billing through you, keep rate differences separate, and auto-post commission entries with TDS deduction. Get accurate commission and incentive reports, plus ready reports for every agent or salesman covering sales, commission and outstanding payment.",
  metaTitle: "SalesMan / Agent Commission Module for TallyPrime",
  metaDescription:
    "Set broker or item-wise commission, choose the base, auto-post commission with TDS and track agent sales and dues.",
  keywords: [
    "salesman module",
    "salesman agent module tallyprime",
    "agent commission software",
    "broker commission tally",
    "rate difference tally",
    "commission settlement software",
    "broker wise sales report",
    "agent commission tds tally",
    "commission incentive software",
    "agent outstanding report tally",
  ],
  features: [
    "Useful for businesses with agents, salesmen or brokers selling products or services",
    "Keep agent sales details with highly configurable commission and incentive rules",
    "Configure commission or incentive broker-wise or stock item-wise",
    "Track agent services and billing routed through you",
    "Choose the commission or incentive calculation base for each sale",
    "Auto-entry for commission with TDS deduction",
    "Get commission and incentive reports with high accuracy",
    "Ready reports for each agent — sales, commission and outstanding payment",
    "Rate difference tracked separately; commission never calculated on RD or taxes",
  ],
  benefits: [
    "Built for businesses that sell through agents, salesmen or brokers",
    "Keep every agent's sales details with flexible commission and incentive rules",
    "Configure commission or incentive broker-wise or stock item-wise",
    "Choose the calculation base that fits each sale",
    "Auto-post commission entries with TDS deduction",
    "Get commission and incentive reports with high accuracy",
    "See agent-wise sales, commission and outstanding payment in ready reports",
    "No more month-end commission arguments or manual calculations",
  ],
  pricing: [{ label: "SalesMan / Agent Module", price: "Rs. 4,500/-" }],
  problem: {
    eyebrow: "The everyday headache",
    title: "Month-end commission, incentives and 'did we pay this?'",
    body: "Selling through agents turns month-end into a scramble — chasing commission calculations, tracking incentives and guessing what is paid. This module keeps agent sales, commission or incentive rules, TDS entries and outstanding payments in TallyPrime, so every payout is clear and accurate.",
  },
  flow: {
    inputTitle: "Step A · In the voucher",
    inputs: [
      "Tag the broker or agent",
      "Choose the commission / incentive base",
      "Add rate difference, if any",
    ],
    engine:
      "Tracks rate difference separately, calculates commission or incentive on the chosen base, and prepares the auto-entry with TDS deduction.",
    outputTitle: "Step B · One click",
    outputs: [
      "Commission / incentive on the chosen base",
      "Auto-entry with TDS deduction",
      "Agent-wise sales, commission and outstanding reports",
      "Paid / unpaid settlement trail",
    ],
  },
  videoCopy: {
    eyebrow: "See it in TallyPrime",
    title: "The agent stays on the voucher, the maths stays automatic",
    body: "The brochure shows the sales voucher and the commission preview side by side. The click-through below follows the same flow with sample data.",
  },
  simulatorCopy: {
    eyebrow: "Click through the module",
    title: "See it in TallyPrime",
    body: "Pick the agent, change the basis or the rate, and watch the commission recalculate. Then mark the settlement as paid.",
  },
  whatYouGetCopy: { eyebrow: "What you get", title: "Built for real broker and agent workflows" },
  howItWorksCopy: { eyebrow: "How it works", title: "From sale to settlement in three steps" },
  benefitsCopy: { eyebrow: "Why sales teams choose Sarvadnya", title: "Know exactly what is due" },
  galleryCopy: { eyebrow: "On the ground", title: "Built around the sales counter" },
  gallery: [
    {
      src: "/assets/images/1554224155-6726b3ff858f.jpg",
      alt: "Sales team reviewing orders and commission records",
      width: 800,
      height: 459,
      caption: "The agent is picked on the sale, so commission follows the invoice.",
    },
  ],
  pillars: [
    {
      title: "Commission setup",
      icon: "percent",
      points: [
        "Configure commission or incentive broker-wise or stock item-wise, on quantity or percentage basis.",
        "Keep agent sales details with flexible rules and choose the calculation base for each sale.",
      ],
      footerLabel: "Broker-wise or item-wise",
      screen: "loadsheet",
    },
    {
      title: "Billing & TDS",
      icon: "receipt",
      points: [
        "Track agent services and billing routed through you, with rate difference kept separate.",
        "Auto-entry for commission with TDS deduction, and commission never calculated on RD or taxes.",
      ],
      footerLabel: "TDS handled automatically",
      screen: "voucher",
    },
    {
      title: "Reports & settlement",
      icon: "printer",
      points: [
        "Get commission and incentive reports with high accuracy.",
        "Ready reports for each agent or salesman cover sales, commission and outstanding payment, plus paid vs unpaid settlement.",
      ],
      footerLabel: "No more 'did we pay this?'",
      screen: "annexure",
    },
  ],
  steps: [
    {
      tag: "Set the rules",
      title: "Configure commission or incentive",
      body: "Set commission or incentive broker-wise or stock item-wise, and choose the calculation base that fits the sale.",
    },
    {
      tag: "Tag the agent",
      title: "Pick the broker in the voucher",
      body: "Select the broker or agent in the sales voucher. Add rate difference if any — it stays separate from the commission base.",
    },
    {
      tag: "Auto-entry & reports",
      title: "Post with TDS and review",
      body: "Commission entries post automatically with TDS deduction. Review agent-wise sales, commission and outstanding payment reports, and mark settlements as paid.",
    },
  ],
  faqs: [
    {
      q: "Who is the SalesMan / Agent Module for?",
      a: "It is useful for businesses that have agents, salesmen or brokers helping sell their products or services. It keeps agent sales details, commission or incentive rules, billing and outstanding payments inside TallyPrime.",
    },
    {
      q: "How can commission or incentive be configured?",
      a: "Commission or incentive can be configured broker-wise or stock item-wise. The calculation base can be selected for each sale, and commission can be a percentage or a fixed amount per quantity.",
    },
    {
      q: "Is commission calculated on the rate difference or on taxes?",
      a: "No. Commission is calculated on the base rate only. The rate difference is tracked separately and taxes are excluded from the commission base.",
    },
    {
      q: "Does the module handle TDS?",
      a: "Yes. Auto-entry for commission with TDS deduction is available, so the commission entry and TDS are posted together.",
    },
    {
      q: "Can I track agent services billed through me?",
      a: "Yes. The module keeps track of agent services and billing routed through you, along with rate difference and settlement status.",
    },
    {
      q: "Which reports are available?",
      a: "Commission and incentive reports with high accuracy, plus ready reports for each agent or salesman covering sales, commission and outstanding payment. Paid vs unpaid commission and rate difference are shown separately.",
    },
    {
      q: "Can I mark commission and RD as paid?",
      a: "Yes. RD and commission can be marked as paid on settlement, which keeps a traceable audit trail and separates paid from unpaid amounts.",
    },
    {
      q: "Which industries can use the SalesMan / Agent Module?",
      a: "It works for any industry that sells through agents, salesmen or brokers — distributors, wholesalers, manufacturers and broker-driven sales teams.",
    },
    {
      q: "Does the SalesMan / Agent Module work inside TallyPrime?",
      a: "Yes. The module runs inside TallyPrime, so agent sales, commission or incentive rules, TDS entries, billing and outstanding reports stay alongside your regular accounting.",
    },
  ],
  simulator: "agent",
  ctaCopy: {
    asideTitle: "Commission, incentive and TDS in one place",
    bullets: [
      "See broker-wise or item-wise setup live",
      "Check auto-entry with TDS and agent reports",
      "Free demo on your own workflow",
    ],
  },
};

const LOGISTICS_TRANSPORT: ModuleDetail = {
  id: "logistics-transport",
  title: "Transport Module for TallyPrime",
  eyebrow: "TallyPrime Add-on · Transport & Logistics",
  heroLead:
    "One software for LR entry, transport billing and final accounting. Add LR details in TallyPrime, bill a single LR or many in one click, print a ready transport bill in seconds, and e-invoice where applicable.",
  suitedFor: ["Truck owners", "Transport agents", "Goods carriers", "Logistics firms"],
  image: "/assets/images/1519003722824-194d4455a60c.jpg",
  imageAlt: "Goods vehicle on a highway",
  videoUrl: "",
  brochureUrl: "/brochures/transport-module-brochure.pdf",
  shortDescription: "LR entry, transport billing and accounting inside TallyPrime.",
  fullDescription:
    "Transport work moves fast, so billing should not slow it down. This module keeps LR entry, transport billing and final accounting in one software — TallyPrime. Add LR details as they happen, print the LR whenever needed, and see every LR entry with required details on one screen. Select a single LR or multiple LRs and bill them in one click. The transport bill print format is ready in seconds, e-invoicing is easy because the plug-in works inside Tally itself, and you can change any LR entry before final billing.",
  metaTitle: "Transport Module for TallyPrime — LR Entry & Billing",
  metaDescription:
    "Add LR entries in TallyPrime, bill one or many LRs in one click, print transport bills in seconds and e-invoice easily.",
  keywords: [
    "transport module tally",
    "transport module for tallyprime",
    "lorry receipt software",
    "lr entry software",
    "lr billing tally",
    "transport billing software",
    "transport bill format tally",
    "lr annexure",
    "freight bill tally",
    "transport e invoicing tally",
  ],
  features: [
    "Add LR entry details directly in TallyPrime",
    "Print the LR from Tally whenever needed",
    "One-screen report of all LR entries with required details",
    "Single-click billing for a single LR or multiple LRs",
    "Ready transport bill print format in a matter of seconds",
    "Easy e-invoicing where applicable — the plug-in works inside Tally itself",
    "Change details in any LR entry before final billing",
    "LR report shows billing status and bill number",
  ],
  benefits: [
    "One software for LR entry, transport billing and final accounting",
    "Just keep adding LR entry details in Tally — no separate register",
    "See all LR entries with required details on one screen",
    "Bill a single LR or multiple LRs in a single click",
    "Get a ready transport bill print format in seconds",
    "Easy e-invoicing inside Tally, where applicable",
    "Full flexibility to change any LR entry before final billing",
    "Nothing unbilled slips through — LR status is always clear",
  ],
  pricing: [{ label: "Transport Module", price: "On request" }],
  problem: {
    eyebrow: "The everyday headache",
    title: "LRs in one book. Bills in another. Billing from memory.",
    body: "When LR entries live in a book or spreadsheet and bills are prepared separately, you have to remember which LR is still unbilled. This module keeps LR entry, billing and accounting together in TallyPrime, so the invoice is created from the LR itself and every LR shows its billing status.",
  },
  flow: {
    inputTitle: "Step A · Create the LR",
    inputs: ["Party and route", "Own or hired vehicle", "Weight, rate and charges"],
    engine:
      "Keeps every LR as the billing source and builds the transport bill from the selected LR or batch of LRs.",
    outputTitle: "Step B · Invoice",
    outputs: [
      "One LR or many in one bill",
      "Ready transport bill in seconds",
      "LR report with billing status",
      "E-invoice inside Tally, where applicable",
    ],
  },
  videoCopy: {
    eyebrow: "See it in TallyPrime",
    title: "From LR entry to freight bill",
    body: "The brochure shows the LR, the freight bill and the LR report. The click-through below follows the same three screens.",
  },
  simulatorCopy: {
    eyebrow: "Click through the module",
    title: "See it in TallyPrime",
    body: "Enter an LR, change its weight or rate, then auto-create an invoice from the unbilled LRs and check the report.",
  },
  whatYouGetCopy: { eyebrow: "What you get", title: "Everything an LR needs, in one place" },
  howItWorksCopy: { eyebrow: "How it works", title: "From LR entry to transport bill in 3 steps" },
  benefitsCopy: { eyebrow: "Business benefits", title: "Every LR billed. Nothing unbilled." },
  galleryCopy: { eyebrow: "On the ground", title: "Built around the LR" },
  gallery: [
    {
      src: "/assets/images/1519003722824-194d4455a60c.jpg",
      alt: "Goods vehicle on a highway",
      width: 800,
      height: 530,
      caption: "One LR carries the party, route, vehicle, weight and rate.",
    },
    {
      src: "/contaner-mgt.jpg",
      alt: "Container truck carrying a shipping container",
      width: 1920,
      height: 1280,
      caption: "Own or hired vehicles are recorded on the same LR.",
    },
    {
      src: "/assets/images/1586528116311-ad8dd3c8310d.jpg",
      alt: "Cargo and shipping documentation",
      width: 800,
      height: 533,
      caption: "The invoice prints with LR details; the annexure exports separately.",
    },
  ],
  pillars: [
    {
      title: "LR Entry",
      icon: "truck",
      points: [
        "Add party, route, vehicle (own or hired), weight, rate and charges directly in TallyPrime.",
        "Print the LR whenever needed, and change any entry before final billing.",
      ],
      footerLabel: "Every LR on one page",
      screen: "loadsheet",
    },
    {
      title: "Single-click billing",
      icon: "receipt",
      points: [
        "Select a single LR or multiple LRs and create the invoice in one click.",
        "The ready transport bill print format is generated in seconds with LR details.",
      ],
      footerLabel: "One click, one or many LRs",
      screen: "voucher",
    },
    {
      title: "LR report & e-invoicing",
      icon: "printer",
      points: [
        "One screen shows all LR entries with required details, billing status and bill number.",
        "Export the annexure, and generate e-invoices easily inside Tally where applicable.",
      ],
      footerLabel: "No more hunting for billed LRs",
      screen: "annexure",
    },
  ],
  steps: [
    {
      tag: "LR entry",
      title: "Record the LR in Tally",
      body: "Add party, route, vehicle, weight, rate and charges once. Print the LR whenever you need it.",
    },
    {
      tag: "Single-click billing",
      title: "Pick one or many LRs",
      body: "See all LR entries on one screen, select a single LR or multiple LRs, and bill them in one click.",
    },
    {
      tag: "Bill & e-invoice",
      title: "Print, export or e-invoice",
      body: "Print the ready transport bill format in seconds, export the annexure, and generate the e-invoice inside Tally where applicable.",
    },
  ],
  faqs: [
    {
      q: "What does the Transport Module do in TallyPrime?",
      a: "It is one software for LR entry, transport billing and final accounting. You add LR details in TallyPrime, see all LR entries on one screen, bill a single LR or multiple LRs in one click, and print a ready transport bill in seconds.",
    },
    {
      q: "Can I print the LR from Tally?",
      a: "Yes. LR entry details are saved in TallyPrime with the option to print the LR whenever needed.",
    },
    {
      q: "How do I bill a single LR or multiple LRs?",
      a: "Select one LR or multiple LRs from the LR report and bill them in a single click. The transport bill print format is ready in seconds with the LR details.",
    },
    {
      q: "Can I change an LR entry before final billing?",
      a: "Yes. You have full flexibility to change details in any LR entry before final billing.",
    },
    {
      q: "Does it support e-invoicing?",
      a: "Yes. Easy e-invoicing is available where applicable because the plug-in works with Tally software itself.",
    },
    {
      q: "How do I know which LR is already billed?",
      a: "The LR report shows the billing status and bill number for every LR, so you can see at a glance which ones are still unbilled.",
    },
    {
      q: "Can the module be customized further?",
      a: "Yes. The module can be customized to fit the way your transport business works. Talk to us about your LR format and billing process.",
    },
    {
      q: "Who is the Transport Module for?",
      a: "It is built for truck owners, transport agents, goods carriers and logistics firms that create lorry receipts, bill freight and keep transport accounting in one place.",
    },
    {
      q: "Does the Transport Module work for owned and hired vehicles?",
      a: "Yes. The LR records whether the vehicle is owned or hired, along with the party, route, weight, rate and charges.",
    },
    {
      q: "Can I export the annexure with the transport bill?",
      a: "Yes. The invoice prints with LR details, and the annexure can be exported for customer reconciliation.",
    },
  ],
  simulator: "transport",
  ctaCopy: {
    asideTitle: "From LR entry to transport bill in seconds",
    bullets: [
      "See single-click billing for one or many LRs",
      "Print the ready transport bill format live",
      "Free demo on your own workflow",
    ],
  },
};

const GARMENT_RETAIL: ModuleDetail = {
  id: "garment-retail",
  title: "Garment & Footwear Billing Module for TallyPrime",
  eyebrow: "TallyPrime Add-on · Garment & Footwear Retail",
  heroLead:
    "Handle ready garments in every colour and size combination without creating items one by one. Set standard cost, selling price, GST details, colour and size in one simple step, bill one piece or many combinations, and see exactly what stock is running short.",
  suitedFor: [
    "Garment stores",
    "Footwear shops",
    "Boutiques",
    "Multi-brand showrooms",
    "Franchise outlets",
  ],
  image: "/assets/images/1523381210434-271e8be1f52b.jpg",
  imageAlt: "Garment and footwear display in a retail store",
  videoUrl: "",
  brochureUrl: "/brochures/garment-footwear-module-brochure.pdf",
  shortDescription: "Colour and size garment billing, bulk purchase and stock reports in Tally.",
  fullDescription:
    "Ready garments come in many colours and sizes, and creating each stock item by hand slows everything down. This module makes it simple. Configure standard cost, selling price, GST details, colour and size in one simple step — no need to create each stock item manually. Bill selected items with colour and size, whether one piece or multiple combinations. Bulk purchase entry saves huge time and reduces manual errors, and the ready stock report by colour and size shows what is falling short so you can order in no time.",
  metaTitle: "Garment & Footwear Billing Module for TallyPrime",
  metaDescription:
    "Set colour, size, GST, cost and price in one step, bill one or many combinations and get ready stock reports in Tally.",
  keywords: [
    "garment module tally",
    "garment footwear module tallyprime",
    "footwear billing software",
    "colour size stock tally",
    "readymade garment billing",
    "closing stock by size",
    "boutique billing software",
    "garment bulk purchase entry tally",
    "ready stock report colour size",
  ],
  features: [
    "Handle ready garments with multiple colour and size combinations",
    "No need to create each stock item manually with GST details and pricing",
    "Set standard cost, selling price, GST details, colour and size in one simple step",
    "Bill selected items with colour and size — one piece or multiple combinations",
    "Bulk purchase entry saves time and reduces manual errors",
    "Ready stock report with colour and size details shows what is falling short",
    "Invoice print with colour and size columns — more items per page",
    "Items created automatically during purchase and sales entry",
  ],
  benefits: [
    "Handle ready garments with multiple colour and size combinations easily",
    "Skip creating each stock item manually with GST details and pricing",
    "Configure standard cost, selling price, GST, colour and size in one simple step",
    "Bill one piece or multi-size combinations with ease",
    "Bulk purchase entry saves huge time and manual errors",
    "Ready stock report by colour and size shows what is falling short",
    "Order only what is short — reorder in no time",
    "Billing stays quick even with lots of variations",
  ],
  pricing: [{ label: "Garment / Footwear Sales Module", price: "Rs. 15,000/-" }],
  problem: {
    eyebrow: "The everyday headache",
    title: "One design. Many colours. Many sizes.",
    body: "Five colours across six sizes is thirty separate items to create by hand before the first bill. This module lets you configure colour, size, GST, cost and price in one simple step, so billing and purchase entry stay fast and stock stays clear.",
  },
  flow: {
    inputTitle: "Step A · Set it up once",
    inputs: ["Colour, size and combination", "Standard cost and selling price", "GST details"],
    engine:
      "Creates the colour-and-size item while you enter the purchase or sale, and keeps stock updated for that exact variation.",
    outputTitle: "Step B · Instant output",
    outputs: [
      "Quantity and amount worked out",
      "Stock updated by colour and size",
      "Ready stock report to reorder short items",
    ],
  },
  videoCopy: {
    eyebrow: "See it in TallyPrime",
    title: "Your invoice and stock, the way TallyPrime shows them",
    body: "The brochure shows the size-column invoice and the closing-stock screen. The click-through below lets you change the sizes yourself.",
  },
  simulatorCopy: {
    eyebrow: "Click through the module",
    title: "See it in TallyPrime",
    body: "Fill the size columns, watch the quantity and total calculate, then open the closing stock to see what is left in each size.",
  },
  whatYouGetCopy: { eyebrow: "What you get", title: "Simple tools that save hours every week" },
  howItWorksCopy: { eyebrow: "How it works", title: "Three steps. No extra training." },
  benefitsCopy: { eyebrow: "Automation for retail", title: "Enter once. TallyPrime does the rest." },
  galleryCopy: { eyebrow: "On the ground", title: "Built around the retail counter" },
  gallery: [
    {
      src: "/assets/images/1523381210434-271e8be1f52b.jpg",
      alt: "Garment and footwear display in a retail store",
      width: 2816,
      height: 1536,
      caption: "Every style, colour and size stays visible at the counter.",
    },
  ],
  pillars: [
    {
      title: "One-step setup",
      icon: "shirt",
      points: [
        "Configure standard cost, selling price, GST details, colour and size in one simple step.",
        "No need to create each stock item manually before billing.",
      ],
      footerLabel: "No item master setup",
      screen: "loadsheet",
    },
    {
      title: "Billing & purchase",
      icon: "receipt",
      points: [
        "Bill selected items with colour and size — one piece or multiple combinations.",
        "Bulk purchase entry saves huge time and reduces manual errors.",
      ],
      footerLabel: "Fast billing, fast purchase",
      screen: "voucher",
    },
    {
      title: "Stock by colour & size",
      icon: "printer",
      points: [
        "Every sale and purchase updates stock by exact colour and size.",
        "The ready stock report shows what is falling short, so you can order in no time.",
      ],
      footerLabel: "Know what is short",
      screen: "annexure",
    },
  ],
  steps: [
    {
      tag: "Set up the item",
      title: "Colour, size and price in one step",
      body: "Configure standard cost, selling price, GST details, colour and size without creating each stock item manually.",
    },
    {
      tag: "Purchase & bill",
      title: "Bulk purchase and easy billing",
      body: "Use bulk purchase entry to save time and reduce errors, then bill selected items by colour and size — one piece or multiple combinations.",
    },
    {
      tag: "Check stock",
      title: "See what is falling short",
      body: "The ready stock report with colour and size details shows what is left and what you need to order.",
    },
  ],
  faqs: [
    {
      q: "What does the Garment & Footwear Module do?",
      a: "It handles ready garments with multiple colour and size combinations, lets you set standard cost, selling price, GST details, colour and size in one simple step, and supports easy billing, bulk purchase entry and ready stock reports.",
    },
    {
      q: "Do I have to create every colour and size as a separate stock item first?",
      a: "No. There is no need to create each stock item manually with GST details and pricing. Colour, size, cost, price and GST can be configured in one simple step.",
    },
    {
      q: "Can I bill one piece or multiple combinations?",
      a: "Yes. Billing works for selected items with colour and size, whether it is one piece or multiple combinations.",
    },
    {
      q: "How does bulk purchase entry help?",
      a: "Bulk purchase entry saves huge time and reduces manual errors when stock arrives in many colours and sizes.",
    },
    {
      q: "Can I see which colour or size is running short?",
      a: "Yes. The ready stock report shows colour and size details, so you can see what is falling short and order it in no time.",
    },
    {
      q: "Does the invoice print colour and size?",
      a: "Yes. The invoice prints with its own colour and size columns, so more items fit on a page and the bill reads clearly.",
    },
    {
      q: "Who is the Garment & Footwear Module for?",
      a: "It is built for garment stores, footwear shops, boutiques, multi-brand showrooms and franchise outlets that sell ready garments or footwear in multiple colours and sizes.",
    },
    {
      q: "Does the Garment & Footwear Module work inside TallyPrime?",
      a: "Yes. The module works inside TallyPrime, so item setup, billing, bulk purchase entry, stock reports and accounting stay in one software.",
    },
    {
      q: "Can I set standard cost, selling price and GST in one step?",
      a: "Yes. Configure standard cost, selling price, GST details, colour and size in one simple step, and there is no need to create each stock item manually with GST and pricing.",
    },
  ],
  simulator: "garment",
  ctaCopy: {
    asideTitle: "Colour, size and stock in one simple step",
    bullets: [
      "See one-step item setup and billing live",
      "Check ready stock reports by colour and size",
      "Free demo on your own workflow",
    ],
  },
};

// CHANGE: 2026-11-16 — Document Management System landing page. Content transcribed from
// the owner-supplied module page/brochure; no claim is added beyond that source. The module
// is not in the modules collection (admin-managed), so this curated entry is what makes
// /modules/document-management render even though /modules/<id> is otherwise DB-driven.
// `image` is deliberately empty: the owner has no product photo yet, and the hero template
// falls back to the solid teal band instead of shipping a broken or unrelated image.
const DOCUMENT_MANAGEMENT: ModuleDetail = {
  id: "document-management",
  title: "Document Management System for TallyPrime",
  eyebrow: "TallyPrime Add-on · Document Management",
  heroLead:
    "Find documents in seconds. Attach once, then open or email in a click. Every invoice, certificate and agreement stays linked to its voucher or master, right inside TallyPrime.",
  suitedFor: [
    "Chartered accountants",
    "C&F agents & CHAs",
    "Transporters",
    "Trusts & NGOs",
    "Schools & colleges",
  ],
  image: "",
  imageAlt: "",
  videoUrl: "",
  videoComingSoon: true,
  brochureUrl: "/brochures/dms-module-brochure.pdf",
  shortDescription: "Attach, view and email documents inside TallyPrime.",
  fullDescription:
    "Invoices, GST certificates, agreements and other proof documents usually live outside Tally - in folders, on someone's phone or in a WhatsApp chat. This module attaches those files to the voucher or master they belong to, so the document opens from the same screen. Attach one file or many, open or print them in a click, and email them to a client, vendor or your CA without leaving TallyPrime.",
  // CHANGE: 2026-11-17 — SERP copy leads with the audit outcome (owner: "focus on audit
  // solution and best preparation for audit"). 35 chars + the 25-char brand suffix = 60,
  // the check:seo limit; the previous 42-char title rendered at 67.
  metaTitle: "Audit-Ready Documents in TallyPrime",
  metaDescription:
    "Attach bills to TallyPrime vouchers. Files stay in your own folders, Tally keeps only the link. Audit-ready, no extra space.",
  keywords: [
    "document management system for tally",
    "document management tallyprime",
    "tally document attachment",
    "attach documents in tallyprime",
    "attach documents to tally voucher",
    "tally dms module",
    "audit preparation checklist",
    "prepare for audit tallyprime",
    "audit solution for small business",
    "email documents from tally",
    "audit ready documents tally",
    "paperless documentation tally",
  ],
  features: [
    "Attach any number of documents to a transaction or master",
    "PDF, Excel, Word and image files all work",
    "Open the attachment in a click from any transaction or master",
    "See every attachment in one report, split by master and transaction",
    "Email attached documents without leaving TallyPrime",
    "Add outside files to the same email for clients or your CA",
    // CHANGE: 2026-11-17 — owner-supplied storage behaviour: Tally keeps the reference,
    // not the file. This is what makes the module usable without buying storage.
    "Tally stores only the link to each file - your company data does not grow",
    "Files stay where you keep them: local folder, shared network folder, or a folder you already use",
    "No dedicated document server and no extra cloud storage to buy",
  ],
  benefits: [
    "No more audit panic: proof is ready all year, on-site or online",
    "Audit preparation without a last-minute paper hunt",
    "No more document hunting: no folders, no WhatsApp chats",
    "Nothing gets lost: each file stays linked to its entry",
    "Centrally stored: one place, no overlap, role-based access",
    "No extra disk space used inside Tally for the documents themselves",
  ],
  problem: {
    eyebrow: "The everyday headache",
    title: "Your entries are in Tally. Your proof is everywhere else.",
    body: "Invoices sit in a cabinet, challans live on someone's phone, scanned bills hide in Downloads. Then the auditor asks for a vendor bill from eight months ago. The module attaches each document to the entry it belongs to.",
  },
  flow: {
    inputTitle: "Step A · Attach once",
    inputs: ["Pick a voucher or master", "Add one file or many", "Save as usual"],
    engine: "Keeps each file linked to its record.",
    outputTitle: "Step B · Find in a click",
    outputs: ["Open from any screen", "Print or email it", "Audit-ready all year"],
  },
  videoCopy: {
    eyebrow: "See it in TallyPrime",
    title: "The document trail, inside TallyPrime",
    body: "The walkthrough is being recorded. Until it is ready, the four points beside it and the brochure cover the same ground.",
  },
  whatYouGetCopy: { eyebrow: "What you get", title: "Attach, view and email. All inside Tally." },
  howItWorksCopy: { eyebrow: "Simple by design", title: "Three steps. That's the whole job." },
  benefitsCopy: { eyebrow: "Why teams choose Sarvadnya", title: "Audit-ready, without the panic" },
  steps: [
    {
      tag: "Attach",
      title: "Attach once",
      body: "Add the file to the voucher or master while you work. Scanned or digital, one or many.",
    },
    {
      tag: "Open",
      title: "Find it in a click",
      body: "Open the document from the same screen, or from the single attachments report.",
    },
    {
      tag: "Share",
      title: "Print or email",
      body: "Send it to a client, vendor or your CA without leaving TallyPrime.",
    },
  ],
  attachGroups: [
    { title: "Company", items: ["Company PAN", "GST certificate", "& more"] },
    { title: "Stock item", items: ["Product image", "Rate chart", "& more"] },
    { title: "Party master", items: ["GST certificate", "PAN copy", "Agreement copy"] },
    { title: "Transaction", items: ["Invoices", "Purchase orders", "Any document"] },
  ],
  audiences: [
    { title: "Chartered accountants", body: "Client records, always at hand." },
    { title: "C&F agents", body: "Consignment papers, sorted." },
    { title: "CHAs", body: "Clearance documents, ready." },
    { title: "Transporters", body: "Trip papers, linked to billing." },
    { title: "Trusts & NGOs", body: "Receipts and records, in order." },
    { title: "Schools & colleges", body: "Admission and fee papers, organised." },
  ],
  ctaCopy: {
    heading: "Book a live TallyPrime demo",
    asideTitle: "Ready for paperless documentation?",
    bullets: [
      "Free demo at your convenience",
      "Bring one messy voucher and your messiest folder",
      "See it on your own TallyPrime data",
    ],
  },
  faqs: [
    {
      q: "What does the Document Management System for TallyPrime do?",
      a: "It lets you attach files such as invoices, purchase orders, GST certificates and agreements to any voucher or master in TallyPrime. You can then open, print or email them from the same screen.",
    },
    {
      q: "How is it different from saving files in folders or a cloud drive?",
      a: "Folders depend on people remembering where something was saved. Here each document is linked to the entry it belongs to, so you open the voucher and the proof is already there.",
    },
    {
      q: "Which file types can I attach?",
      a: "PDF, Excel, Word and images such as JPG. Nothing needs to be converted first.",
    },
    {
      q: "How does it help during audits?",
      a: "Proof documents stay ready all year. For an on-site or online audit, open the entry and show the document - no sitting with your CA to dig papers out.",
    },
    {
      q: "Can I email documents from inside Tally?",
      a: "Yes. Email the attached documents, or add outside files to the same email, straight from TallyPrime.",
    },
    {
      q: "Who controls who can view or upload?",
      a: "Rights are set by user role, so an administrator and a staff member see and do different things. Audit logs keep the trail accountable.",
    },
    {
      q: "Is it only for large businesses?",
      a: "No. Small shops, growing firms and large offices all use it. If your work runs on paperwork, it saves time from the first week.",
    },
    // CHANGE: 2026-11-17 — the three questions buyers ask about cost of ownership:
    // does it take space, do I need a server, and how does it help at audit time.
    {
      q: "Does attaching documents increase my Tally company data size?",
      a: "No. Tally stores only the reference to the file; the document itself stays in the folder you keep it in. Your company data does not grow by the size of the attachments.",
    },
    {
      q: "Do I need a dedicated server or extra cloud storage?",
      a: "No. There is no separate document server to run and no extra cloud space to buy. Point the module at a folder on your own computer, a shared network folder, or a folder you already keep in a cloud drive. Tally keeps the link to that file.",
    },
    {
      q: "How does this help me prepare for an audit?",
      a: "The auditor asks for a voucher and the proof for it is one click away instead of a search through folders and chats. Keep attaching as you bill through the year and the audit file is ready before the auditor arrives, on-site or online.",
    },
  ],
};

export const moduleDetails: Record<string, ModuleDetail> = {
  "container-handling": CONTAINER_HANDLING,
  "cf-agencies": CFA_AGENCIES,
  "housing-societies": HOUSING_SOCIETIES,
  "sales-commission": SALES_COMMISSION,
  "logistics-transport": LOGISTICS_TRANSPORT,
  "garment-retail": GARMENT_RETAIL,
  // CHANGE: 2026-11-16 — curated page that does not need a modules DB row.
  "document-management": DOCUMENT_MANAGEMENT,
};

export function getModuleDetail(slug: string): ModuleDetail | null {
  return moduleDetails[slug] ?? null;
}

/**
 * CHANGE: 2026-11-02 — hand-tuned SERP copy for the modules that live only in the database.
 *
 * WHY: those pages previously shipped `module.title` as the <title> and the first 158
 * characters of `shortDescription` as the description. That ranks but does not get clicked —
 * the owner's report was impressions without clicks. Every claim below is taken from that
 * module's own DB record (scripts/seed_modules.mjs); nothing new is stated about the product.
 * Keeping the copy here instead of editing the DB means the admin panel stays the source of
 * truth for the page body, while <title>/<description> stay engineered for the SERP.
 *
 * CHANGE: 2026-11-03 — retained as the fallback for any module added later in the admin panel;
 * the six shipped modules now carry the same values in their curated entries.
 */
const META_OVERRIDES: Record<string, { title: string; description: string; keywords?: string[] }> = {
  "cf-agencies": {
    title: "CFA Module for TallyPrime — Job & Reimbursable Billing",
    description:
      "Create jobs, connect expenses, auto-fetch reimbursables and print GST-ready CFA invoices in your format inside TallyPrime.",
    keywords: ["cfa module", "clearing and forwarding tally", "cfa billing software", "job work billing tally", "reimbursable billing"],
  },
  "housing-societies": {
    title: "Housing Society Billing Module for TallyPrime",
    description:
      "Manage member and share details, auto-bill maintenance, track interest and get audit-ready Form I/Form J reports in Tally.",
    keywords: ["housing society module", "society maintenance billing", "society accounting software", "interest on delayed payment"],
  },
  "sales-commission": {
    title: "SalesMan / Agent Commission Module for TallyPrime",
    description:
      "Set broker or item-wise commission, choose the base, auto-post commission with TDS and track agent sales and dues.",
    keywords: ["salesman module", "agent commission software", "broker commission tally", "rate difference tally"],
  },
  "logistics-transport": {
    title: "Transport Module for TallyPrime — LR Entry & Billing",
    description:
      "Add LR entries in TallyPrime, bill one or many LRs in one click, print transport bills in seconds and e-invoice easily.",
    keywords: ["transport module tally", "lorry receipt software", "lr billing tally", "transport billing software"],
  },
  "garment-retail": {
    title: "Garment & Footwear Billing Module for TallyPrime",
    description:
      "Set colour, size, GST, cost and price in one step, bill one or many combinations and get ready stock reports in Tally.",
    keywords: ["garment module tally", "footwear billing software", "colour size stock tally", "readymade garment billing"],
  },
};

/** Cut at a word boundary under `max` so a snippet never stops mid-word or mid-comma. */
function clampDescription(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  const trimmed = (space > 40 ? cut.slice(0, space) : cut).replace(/[\s.,;:—–-]+$/, "");
  return `${trimmed}.`;
}

/**
 * CHANGE: 2026-11-02 — description now leads with the outcome and stops on a clean boundary.
 * The old version hard-sliced at 158 characters, which cut words in half AND stayed inside the
 * 122-character budget the contact CTA leaves us (the suffix adds 38 chars).
 */
function metaDescriptionFor(module: Module): string {
  const short = (module.shortDescription || "").trim();
  const benefit = (module.benefits?.[0] || "").trim();
  const base = [short, benefit].filter(Boolean).join(" ") || (module.fullDescription || "").trim();
  return clampDescription(base || module.title, 118);
}

/** `${title} for TallyPrime`, unless the title already names Tally (avoids "Tally … Tally"). */
function metaTitleFor(module: Module): string {
  const title = (module.title || "").trim();
  if (/tally/i.test(title)) return title;
  return `${title} for TallyPrime`;
}

/**
 * Fallback for any module that has no curated brochure page yet. Every field comes from the
 * DB record, so a newly added module is a working page without a code change.
 */
export function detailFromModule(module: Module): ModuleDetail {
  const id = module.id || module._id || "";
  const meta = META_OVERRIDES[id];
  return {
    id,
    title: module.title,
    eyebrow: module.category || "TallyPrime Module",
    heroLead: module.shortDescription,
    suitedFor: [],
    image: module.image || "/TDLandCustom.jpg",
    imageAlt: `${module.title} for TallyPrime`,
    // CHANGE: 2026-11-03 — the DB still holds a placeholder video for five modules; never ship it.
    videoUrl: hasEmbeddableVideo(module.videoUrl) ? module.videoUrl : "",
    brochureUrl: module.brochureUrl,
    shortDescription: module.shortDescription,
    fullDescription: module.fullDescription,
    metaTitle: meta?.title ?? metaTitleFor(module),
    metaDescription: meta?.description ?? metaDescriptionFor(module),
    keywords: [
      ...(meta?.keywords ?? []),
      (module.title || "").toLowerCase(),
      `${(module.title || "").toLowerCase()} for tallyprime`,
      "tallyprime module",
      "tally tdl module",
      module.category?.toLowerCase() || "business module",
    ].filter(Boolean),
    features: module.features ?? [],
    benefits: module.benefits ?? [],
    pricing: module.pricing,
  };
}
