'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../../../components/Footer';
import UnifiedContactModal, { FormType } from '../../../components/UnifiedContactModal';

// CHANGE: 2026-09-11 — Hero artwork sits in the right column of a two-column hero.
// Earlier design used both a 16:9 full-bleed hero and then a rotating slider — both made the
// section too tall / changed backgrounds. Reverted to ONE static image.
// CHANGE: 2026-12-10 — artwork replaced with the owner's "tallyonmobile bg" (see below).

export default function MobileAppBizPage() {
  const [modalConfig, setModalConfig] = useState<{isOpen: boolean; type: FormType; service: string}>({
    isOpen: false,
    type: 'enquire',
    // CHANGE: 2026-12-01 — owner: never use the old brand name for this product on the page.
    service: 'Tally on Mobile'
  });

  const openModal = (type: FormType, service: string = 'Mobile App for Tally') => {
    setModalConfig({ isOpen: true, type, service });
  };

  // CHANGE: 2026-12-31 — feature grid aligned to the owner-supplied creative:
  // Quotations & Orders, Record Collections, E-Way Bill & E-Invoice, Follow-up Reminders,
  // Team Access & Alerts, Live Business Reports.
  const mobileFeatures = [
    {
      title: "Quotations & Orders",
      desc: "Create quotations and sales orders from your phone — everything syncs back to Tally.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      title: "Record Collections",
      desc: "Record receipts and collections against customer invoices while you are on the move.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    },
    {
      title: "E-Way Bill & E-Invoice",
      desc: "Generate e-way bills and e-invoices directly from your mobile, from any location.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "Follow-up Reminders",
      desc: "Set follow-ups and send payment reminders to customers from your phone.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Team Access & Alerts",
      desc: "Give each team member limited access based on their job role and stay updated with activity alerts.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: "Live Business Reports",
      desc: "Check live sales, collections, outstanding and stock reports on your mobile — with multiple filters.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  // CHANGE: 2026-12-31 — manager feedback: present benefits by role (owner, sales team,
  // accounts team) instead of feature jargon, keeping the Tally on Mobile name.
  const roleBenefits = [
    {
      title: "For Business Owners",
      desc: "Check live sales, collections, outstanding and stock reports on your phone. Give each team member limited access and stay updated with alerts.",
    },
    {
      title: "For Your Sales Team",
      desc: "Create quotations and sales orders, record collections and set follow-up reminders from the phone — everything syncs back to Tally.",
    },
    {
      title: "For Your Accounts Team",
      desc: "Generate e-way bills and e-invoices, create sales and purchase invoices, and record receipts and payments from any location — keeping Tally updated.",
    },
  ];

  return (
    <div className="min-h-screen bg-[linear-gradient(90deg,rgba(249,251,245,1)_0%,rgba(244,242,234,1)_53%,rgba(238,236,223,1)_100%)]  text-slate-900">
      {/* Cinematic Hero Section (Themed Hero) */}
{/* CHANGE: 2026-08-26 — Removed the solid bg-white band so the hero blends into the page's
          cream/teal gradient (matches AMC/TDL/other service page heroes). */}
        {/* CHANGE: 2026-09-11 — Hero bg replaced with solid #F3EEE5 (was transparent over the page's
            cream gradient) so the dark text stays readable. */}
      <section className="relative overflow-hidden bg-[#F3EEE5] border-b border-[#006569]/10">
        {/* Cinematic Hero — two-column at lg (text left, artwork right). */}
        {/* CHANGE: 2026-12-01 — the old absolute overlay put the headline on top of the artwork at
            768-1279px and the width/height hints (2752x1536) did not match the file (2077x1536),
            stretching it ~32% horizontally. Now a real grid column: no overlap at any width, the
            image keeps its natural ratio, and the section height comes from the content. */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text column */}
          <div className="min-w-0 max-w-2xl">
            <div className="flex items-center gap-4 mb-5 sm:mb-6">
              {/* CHANGE: 2026-08-26 — Badge aligned to house style (solid white pill + border + shadow, as on AMC/TDL). */}
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white border border-[#006569]/10 text-[#006569] text-xs font-bold uppercase tracking-widest shadow-sm">
                <span className="flex h-0.5 w-0.5 rounded-full bg-[#006569]"></span>
                Mobile Intelligence
              </div>
              
            </div>
            {/* CHANGE: 2026-12-07 — headline/content refocused on the mobile app use-case (orders + sales team control on mobile).
                CHANGE: 2026-12-31 — benefit-first headline per manager feedback; keep Tally on Mobile as the product name.
                CHANGE: 2026-12-31 — headline/subheading updated to the owner-supplied creative copy. */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-5 sm:mb-6 leading-tight tracking-tight">
              Access Your Business Reports from Tally{' '}
              <span className="text-[#006569]">on Your Mobile!</span>
            </h1>
            <p className="text-slate-600 text-base md:text-lg max-w-xl leading-relaxed mb-7 sm:mb-8 font-semibold">
              Track, manage, and sync your business data on the go.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              {/* CHANGE: 2026-12-01 — "Get Now" replaced by "Download Now" (owner). It opens our
                  own installation page, which then links out to the app builds. */}
              <Link
                href="/services/mobile-app-biz/download"
                className="inline-flex items-center justify-center px-5 sm:px-6 py-3.5 sm:py-4 bg-[#006569] text-white rounded-xl font-black text-xs uppercase tracking-widest transition-colors shadow-lg shadow-[#006569]/20 hover:bg-[#045A57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] focus-visible:ring-offset-2"
              >
                Download Now
              </Link>
              <button
                onClick={() => openModal('callback')}
                className="inline-flex items-center justify-center px-5 sm:px-6 py-3.5 sm:py-4 bg-white text-[#006569] border border-[#006569]/20 rounded-xl font-black text-xs uppercase tracking-widest transition-colors hover:bg-[#E5F4F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] focus-visible:ring-offset-2"
              >
                Request a call back
              </button>
            </div>
            {/* CHANGE: 2026-12-01 — owner: the download flow is a free-trial claim, so the 7-day
                term is stated next to the CTA. Cost and payment-method wording was removed on
                the owner's instruction; no price, rating or user count is claimed. */}
            <p className="mt-3 break-words text-xs font-semibold text-slate-500">
              7-day free trial &middot;{' '}
              <Link
                href="/news/free-trial-tally-on-mobile"
                className="font-bold text-[#006569] underline underline-offset-2 hover:text-[#045A57]"
              >
                How the trial works
              </Link>
            </p>
          </div>

          {/* Artwork column — desktop only. CHANGE: 2026-12-10 — owner supplied the new hero
              artwork ("tallyonmobile bg.png", 942x1093, transparent corners). Pre-encoded to
              WebP so the hero is ~92 KB instead of 1.17 MB, and the box now matches the real
              ratio with object-contain, so nothing is cropped or stretched. No card frame: the
              artwork's transparent corners should sit directly on the hero background.
              CHANGE: 2026-12-10 — owner: "image is too large, reduce size by 20%" (max-w-md 28rem -> 22.4rem). */}
          <div className="hidden lg:block">
            <div className="relative mx-auto w-full max-w-[22.4rem] aspect-[942/1093]">
              <Image
                src="/tally-on-mobile-hero.webp"
                alt="Live Tally business dashboards on your mobile phone"
                fill
                sizes="(min-width: 1024px) 22.4rem, 100vw"
                priority
                className="object-contain"
              />
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          {/* CHANGE: 2026-12-01 — renamed per owner: the product is Tally on Mobile. */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-3 sm:mb-4">What You and Your Team Can Do with Tally on Mobile</h2>
          <p className="text-slate-500 font-medium text-sm sm:text-base max-w-2xl mx-auto">Benefits for the business owner, the sales team and the accounts team — from the data already in your Tally.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {mobileFeatures.map((feature, i) => (
            <div key={i} className="h-full p-6 sm:p-8 bg-white rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-12 h-12 bg-[#E5F4F4] text-[#006569] rounded-2xl flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2 sm:mb-3">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Role Benefits — CHANGE: 2026-12-31 — manager feedback: answer "what can my team do?"
          by role (owner, sales team, accounts team) and keep controlled access clear. */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-3 sm:mb-4">Who Benefits from Tally on Mobile?</h2>
          <p className="text-slate-500 font-medium text-sm sm:text-base max-w-2xl mx-auto">See what you, your sales team and your accounts team can do from the mobile phone — with controlled access to your Tally data.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {roleBenefits.map((role) => (
            <div key={role.title} className="h-full p-6 sm:p-8 bg-white rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 mb-2 sm:mb-3">{role.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{role.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm font-semibold text-[#006569]">
          Controlled access: you decide what each user can see and can remove access at any time.
        </p>
      </section>

      {/* Analytics Section */}
      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* CHANGE: 2026-12-31 — replaced the third-party "India's No.1 Tally on Mobile App"
              banner with our own Tally on Mobile promo creative (no third-party brand/claim). */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl aspect-[2/1] max-w-lg mx-auto w-full">
            <Image
              src="/promo-popup/8.webp"
              alt="Tally on Mobile reports showing sales, cash flow and outstanding on a phone"
              fill
              sizes="(min-width: 1024px) 32rem, 100vw"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 space-y-6 sm:space-y-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight">Your Entire Business At <span className="text-[#006569]">Your Fingertips</span></h2>
            <div className="space-y-5 sm:space-y-6">
              {[
                { title: "Instant Sales Analysis", desc: "Track your top-performing customers, fast-moving items, and monthly sales trends at a glance." },
                { title: "Live Inventory Control", desc: "Never lose an order. Check live godown-wise stock levels instantly while negotiating with a client." },
                { title: "Stop Bad Debts", desc: "View party-wise aging reports to see exactly who owes you money and for how many days." },
                // CHANGE: 2026-12-01 — was "AES-256 Encryption". The product documentation only
                // says data is encrypted during sync and stays readable offline; no cipher claim.
                { title: "Encrypted Sync, Offline View", desc: "Data is encrypted while it syncs, and the last synced data stays readable on your mobile phone without a network." }
              ].map((benefit, i) => (
                <div key={i} className="flex gap-3 sm:gap-4">
                  <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-[#E5F4F4] text-[#006569] flex items-center justify-center">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-900">{benefit.title}</h4>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-2 sm:pt-4">
               <button 
                  onClick={() => openModal('quote')}
                  className="px-8 sm:px-10 py-3.5 sm:py-4 bg-[#006569] text-white rounded-xl sm:rounded-2xl font-black text-xs uppercase tracking-widest transition-colors shadow-lg hover:bg-[#045A57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006569] focus-visible:ring-offset-2"
               >
              Contact Us
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#006569] py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">Stop Waiting for Reports. Take Control Today.</h2>
          <p className="text-[#E5F4F4] text-sm mb-7 sm:mb-8 max-w-md mx-auto leading-relaxed">
            Check your numbers, follow up on payments and book orders from your mobile phone — with the data that is already in Tally.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {/* CHANGE: 2026-12-01 — primary CTA is the download page (instructions first), not a
                direct jump off-site. */}
            <Link
              href="/services/mobile-app-biz/download"
              className="px-6 sm:px-7 py-3.5 bg-white text-[#006569] rounded-xl font-black text-xs uppercase tracking-widest hover:bg-[#E5F4F4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#006569]"
            >
              Download Now
            </Link>
            <button
              onClick={() => openModal('enquire')}
              className="px-6 sm:px-7 py-3.5 bg-white/10 border border-white/20 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#006569]"
            >
              Ask About Plans
            </button>
          </div>
        </div>
      </section>

      <UnifiedContactModal 
        isOpen={modalConfig.isOpen} 
        onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
        type={modalConfig.type}
        prefillService={modalConfig.service}
      />
      <Footer />
    </div>
  );
}
