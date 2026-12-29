import { MongoClient } from 'mongodb';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CHANGE: 2026-12-29 — benefit-led module copy synced with lib/module-details.ts
// (simpler sales language + JFM focus benefits for CFA, Transport, Container Handling,
// Housing Society, Garment and SalesMan / Agent).
const modules = [
  {
    id: "cf-agencies",
    title: "CFA Module",
    shortDescription: "Job billing, reimbursables and multi-currency CFA invoices in Tally.",
    fullDescription: "Clearing and forwarding means many jobs, many expenses and bills that must match. This module keeps job creation, expenses, income, billing and accounting in one place — TallyPrime. Create jobs manually or import them from Excel with all details. Connect expenses and income to the job, auto-fetch expenses with amounts into sales or reimbursable bills, and track expenses booked vs billed so corrections happen before the final bill. Choose the invoice format you need — local multi-currency, local in foreign currency, export in foreign currency, or export/SEZ with LUT/Bond details. Print Tax Invoice, Debit Note or Credit Note with selected job details, get GST-compliant e-invoices in your own CFA format, and check profitability of one job or all jobs in a single click.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    // CHANGE: 2026-10-31 — real PDF brochure (owner replaced the old image brochures).
    brochureUrl: "/brochures/cfa-module-brochure.pdf",
    image: "/assets/images/1586528116311-ad8dd3c8310d.jpg",
    features: [
      "Create jobs with full details manually or import them from Excel",
      "Connect expenses and income to every job",
      "Make sales or reimbursable bills with auto-fetched expenses and amounts",
      "GST-compliant e-invoice in your own CFA format",
      "Choose the invoice format: local multi-currency, local foreign currency, export foreign currency, or export/SEZ with LUT/Bond details",
      "Print Tax Invoice, Debit Note and Credit Note with selected job details",
      "Analyze profitability of one job or all jobs in a single click",
      "Track expenses booked vs billed and correct them before the final bill",
      "Close single or multiple jobs after final billing"
    ],
    benefits: [
      "One software for job billing and accounting — no double work",
      "Easy job creation — enter details manually or import from Excel",
      "Expenses and income stay connected to the job",
      "Reimbursable bills auto-fetch expenses with amounts — nothing gets missed",
      "GST-compliant e-invoice in your own CFA format",
      "Choose the invoice format that fits — local, multi-currency, foreign currency or export/SEZ with LUT/Bond",
      "Print Tax Invoice, Debit Note or Credit Note with selected job details",
      "See job profitability in one click and fix booked vs billed before final billing"
    ],
    pricing: [
      { label: "CFA Module", price: "Rs. 25,000/-" }
    ],
    category: "Vertical Solution"
  },
  {
    id: "housing-societies",
    title: "Housing Society Module",
    shortDescription: "Member records, maintenance billing, interest and audit reports in Tally.",
    fullDescription: "Housing society work means member records, recurring bills and interest calculations every month. This module keeps all of it inside TallyPrime. Maintain each member's personal, share, mortgage and nomination details in one place. Generate monthly or quarterly maintenance bills quickly, track interest due on pending payments with high accuracy, and bulk print or email bills directly from Tally with interest, due amount and last receipt details. When a flat changes hands, shift billing to the new member and stop the old member's bill easily. Get audit-ready reports such as Form I and Form J from Tally itself, with GST handled as per the Society Act.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    brochureUrl: "/brochures/housing-society-module-brochure.pdf",
    image: "/housing society.png",
    features: [
      "Keep members' personal, share, mortgage and nomination details in one place",
      "Track interest due on pending payments anytime with high accuracy",
      "Quick monthly or quarterly maintenance bill generation",
      "Bulk print or email bills directly from Tally with interest, due amount and last receipt details",
      "Shift billing to a new member while stopping the old member's bill",
      "Get audit-ready reports such as Form I and Form J from Tally itself",
      "Print bills with outstanding and interest details (with or without receipt)",
      "GST compliant as per the Society Act"
    ],
    benefits: [
      "All member details — personal, share, mortgage and nomination — in one place",
      "Interest due on pending payments is easy to track and highly accurate",
      "Monthly or quarterly maintenance bills are ready in quick steps",
      "Bulk print or email bills with interest, due amount and last receipt details",
      "Shift billing to the new member and stop the old member's bill easily",
      "Get audit-ready reports like Form I and Form J from Tally itself",
      "No more manual billing and interest maths every month",
      "GST compliant as per the Society Act; billing stops for transferred flats"
    ],
    pricing: [
      { label: "Housing Society Module (implementation charges extra)", price: "Rs. 18,000/-" }
    ],
    category: "Vertical Solution"
  },
  {
    id: "sales-commission",
    title: "SalesMan / Agent Module",
    shortDescription: "Broker and agent commission, incentives, TDS and settlement in Tally.",
    fullDescription: "If agents, salesmen or brokers help sell your products or services, this module keeps their sales and payouts clear inside TallyPrime. Keep agent sales details with highly configurable commission and incentive rules — set them broker-wise or stock item-wise, and choose the calculation base for each sale. Track agent services billing through you, keep rate differences separate, and auto-post commission entries with TDS deduction. Get accurate commission and incentive reports, plus ready reports for every agent or salesman covering sales, commission and outstanding payment.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    brochureUrl: "/brochures/salesman-agent-module-brochure.pdf",
    image: "/assets/images/1554224155-6726b3ff858f.jpg",
    features: [
      "Useful for businesses with agents, salesmen or brokers selling products or services",
      "Keep agent sales details with highly configurable commission and incentive rules",
      "Configure commission or incentive broker-wise or stock item-wise",
      "Track agent services and billing routed through you",
      "Choose the commission or incentive calculation base for each sale",
      "Auto-entry for commission with TDS deduction",
      "Get commission and incentive reports with high accuracy",
      "Ready reports for each agent — sales, commission and outstanding payment",
      "Rate difference tracked separately; commission never calculated on RD or taxes"
    ],
    benefits: [
      "Built for businesses that sell through agents, salesmen or brokers",
      "Keep every agent's sales details with flexible commission and incentive rules",
      "Configure commission or incentive broker-wise or stock item-wise",
      "Choose the calculation base that fits each sale",
      "Auto-post commission entries with TDS deduction",
      "Get commission and incentive reports with high accuracy",
      "See agent-wise sales, commission and outstanding payment in ready reports",
      "No more month-end commission arguments or manual calculations"
    ],
    pricing: [
      { label: "SalesMan / Agent Module", price: "Rs. 4,500/-" }
    ],
    category: "Business Booster"
  },
  {
    id: "logistics-transport",
    title: "Transport Module",
    shortDescription: "LR entry, transport billing and accounting inside TallyPrime.",
    fullDescription: "Transport work moves fast, so billing should not slow it down. This module keeps LR entry, transport billing and final accounting in one software — TallyPrime. Add LR details as they happen, print the LR whenever needed, and see every LR entry with required details on one screen. Select a single LR or multiple LRs and bill them in one click. The transport bill print format is ready in seconds, e-invoicing is easy because the plug-in works inside Tally itself, and you can change any LR entry before final billing.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    brochureUrl: "/brochures/transport-module-brochure.pdf",
    image: "/assets/images/1519003722824-194d4455a60c.jpg",
    features: [
      "Add LR entry details directly in TallyPrime",
      "Print the LR from Tally whenever needed",
      "One-screen report of all LR entries with required details",
      "Single-click billing for a single LR or multiple LRs",
      "Ready transport bill print format in a matter of seconds",
      "Easy e-invoicing where applicable — the plug-in works inside Tally itself",
      "Change details in any LR entry before final billing",
      "LR report shows billing status and bill number"
    ],
    benefits: [
      "One software for LR entry, transport billing and final accounting",
      "Just keep adding LR entry details in Tally — no separate register",
      "See all LR entries with required details on one screen",
      "Bill a single LR or multiple LRs in a single click",
      "Get a ready transport bill print format in seconds",
      "Easy e-invoicing inside Tally, where applicable",
      "Full flexibility to change any LR entry before final billing",
      "Nothing unbilled slips through — LR status is always clear"
    ],
    pricing: [
      { label: "Transport Module", price: "TBD" }
    ],
    category: "Vertical Solution"
  },
  {
    id: "container-handling",
    title: "Container Handling Module",
    shortDescription: "Container log sheet billing, reports and e-invoicing in TallyPrime.",
    fullDescription: "Container handling runs on movement details and quick billing. This module keeps both inside TallyPrime: add container movements as they happen, pick the unbilled log sheets you want to bill, and generate invoices automatically. See every movement on one screen, get complete details in PDF or Excel, change any log sheet before final billing, and raise e-invoices easily because the plug-in works inside Tally itself. Log sheet handling and accounting stay in one software.",
    videoUrl: "https://youtu.be/YqqtzzDL6o8",
    // CHANGE: 2026-10-31 — replaced the old space-and-typo filename with the clean PDF.
    brochureUrl: "/brochures/container-handling-module-brochure.pdf",
    image: "/contaner-mgt.jpg",
    features: [
      "Record container movement details directly in TallyPrime",
      "One-screen report of all container movements with required details",
      "Auto-bill selected unbilled log sheets — single party or bulk",
      "Get complete log sheet and billing details in PDF or Excel",
      "Easy e-invoicing inside Tally — the plug-in works with Tally itself",
      "Change details in any log sheet before final billing",
      "Print bills with annexure, or print/export the annexure alone",
      "Unbilled log sheet report shows exactly what is pending billing"
    ],
    benefits: [
      "One software for container log sheets and accounting — no double entry",
      "Just keep adding container movement details in Tally",
      "See every container movement with required details on one screen",
      "Auto-bill the unbilled log sheets you select — no manual invoice typing",
      "Get complete details in PDF or Excel whenever you need them",
      "E-invoicing made easy because the module runs inside Tally itself",
      "Full flexibility to edit any log sheet before final billing",
      "Every log sheet gets billed — nothing slips through"
    ],
    pricing: [
      { label: "Container Handling Module (invoice format not included)", price: "Rs. 18,000/-" }
    ],
    category: "Vertical Solution"
  },
  {
    id: "garment-retail",
    title: "Garment / Footwear Sales Module",
    shortDescription: "Colour and size garment billing, bulk purchase and stock reports in Tally.",
    fullDescription: "Ready garments come in many colours and sizes, and creating each stock item by hand slows everything down. This module makes it simple. Configure standard cost, selling price, GST details, colour and size in one simple step — no need to create each stock item manually. Bill selected items with colour and size, whether one piece or multiple combinations. Bulk purchase entry saves huge time and reduces manual errors, and the ready stock report by colour and size shows what is falling short so you can order in no time.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    brochureUrl: "/brochures/garment-footwear-module-brochure.pdf",
    image: "/assets/images/1523381210434-271e8be1f52b.jpg",
    features: [
      "Handle ready garments with multiple colour and size combinations",
      "No need to create each stock item manually with GST details and pricing",
      "Set standard cost, selling price, GST details, colour and size in one simple step",
      "Bill selected items with colour and size — one piece or multiple combinations",
      "Bulk purchase entry saves time and reduces manual errors",
      "Ready stock report with colour and size details shows what is falling short",
      "Invoice print with colour and size columns — more items per page",
      "Items created automatically during purchase and sales entry"
    ],
    benefits: [
      "Handle ready garments with multiple colour and size combinations easily",
      "Skip creating each stock item manually with GST details and pricing",
      "Configure standard cost, selling price, GST, colour and size in one simple step",
      "Bill one piece or multi-size combinations with ease",
      "Bulk purchase entry saves huge time and manual errors",
      "Ready stock report by colour and size shows what is falling short",
      "Order only what is short — reorder in no time",
      "Billing stays quick even with lots of variations"
    ],
    pricing: [
      { label: "Garment / Footwear Sales Module", price: "Rs. 15,000/-" }
    ],
    category: "Vertical Solution"
  }
  // {
  //   id: "excel-to-tally",
  //   title: "Excel to Tally Import",
  //   shortDescription: "Eliminate manual data entry. Bulk import thousands of vouchers and masters from Excel to Tally in seconds.",
  //   fullDescription: "Stop wasting hours on manual data entry. Seamlessly migrate thousands of sales invoices, purchase vouchers, bank statements, and masters from any Excel sheet straight into TallyPrime. Enjoy lightning-fast, 100% error-free data imports with our intelligent mapping utility.",
  //   videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  //   brochureUrl: "/brochures/excel-import.pdf",
  //   image: "/assets/images/excel-to-tally-new.jpg",
  //   features: [
  //     "Intelligent Custom Mapping",
  //     "Pre-Import Error Validation",
  //     "Supports All Tally Voucher Types",
  //     "Multi-Company Import Capability"
  //   ],
  //   benefits: [
  //     "Save 90% on manual entry time",
  //     "Eliminate costly human errors",
  //     "Execute rapid bulk data migration",
  //     "Enjoy a simple, intuitive interface"
  //   ],
  //   category: "Utility Module"
  // }
];

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI not found in environment');
    process.exit(1);
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('Connected to MongoDB');
    const db = client.db();
    const collection = db.collection('modules');

    // Clear existing
    await collection.deleteMany({});
    console.log('Cleared existing modules');

    // Insert new
    const result = await collection.insertMany(modules.map(m => ({
      ...m,
      createdAt: new Date(),
      updatedAt: new Date()
    })));

    console.log(`Successfully seeded ${result.insertedCount} modules`);
  } catch (error) {
    console.error('Error seeding modules:', error);
  } finally {
    await client.close();
  }
}

seed();
