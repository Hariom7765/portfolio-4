import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "PRIVACY POLICY // ARCADE SYSTEMS",
  description: "Data governance, local storage specifications, and telemetry terms ready for copy injection.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f0] text-[#111111] rounded-none">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-block bg-black text-white hover:bg-[#22b2ff] hover:text-black font-arcade-mono font-bold text-xs px-3 py-2 border-[2px] border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-none rounded-none"
          >
            [RETURN TO MAIN TERMINAL]
          </Link>
        </div>

        {/* Page Header Box */}
        <div className="bg-white border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 sm:p-8 mb-8 rounded-none">
          <div className="inline-block bg-[#aa88ff] text-black text-xs font-arcade-header px-2.5 py-1 border-[2px] border-black mb-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none">
            LEGAL REGISTRY // DOCUMENT REF 0x7F
          </div>
          <h1 className="font-arcade-header text-3xl sm:text-4xl text-black uppercase mb-3">
            PRIVACY POLICY & DATA GOVERNANCE
          </h1>
          <div className="font-arcade-mono text-xs text-zinc-700 space-y-1">
            <div>REVISION STATUS: DRAFT READY FOR COPY INJECTION</div>
            <div>EFFECTIVE DATE: OCTOBER 2026</div>
            <div>JURISDICTION: GLOBAL EDGE RUNTIME DEPLOYMENT</div>
          </div>
        </div>

        {/* Notice Box */}
        <div className="bg-[#ffd700] border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 mb-8 rounded-none font-arcade-mono text-xs text-black">
          <span className="font-bold uppercase">[SYSTEM NOTICE: COPY INJECTION SCAFFOLD]</span>
          <p className="mt-1">
            This document structure is formatted and tagged according to neo-brutalist arcade design rules. Insert official legal provisions into the designated injection slots below.
          </p>
        </div>

        {/* Scaffolded Content Sections */}
        <div className="space-y-6">
          {/* Section 1 */}
          <section className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 rounded-none">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 bg-[#22e277] border border-black inline-block rounded-none" />
              <h2 className="font-arcade-header text-xl text-black uppercase">
                1.0 SCOPE & DATA COLLECTION SPECIFICATIONS
              </h2>
            </div>
            <div className="font-arcade-mono text-xs text-zinc-800 leading-relaxed space-y-3">
              <p>
                The developer portfolio operates strictly under client-side execution parameters.
                Personal identity information, contact vectors, or device fingerprints are not harvested without explicit user consent.
              </p>
              {/* Injection Target Box */}
              <div className="bg-[#f4f4f0] border-[2px] border-dashed border-black p-4 font-arcade-mono text-xs text-zinc-600 rounded-none">
                <span className="font-bold text-black block mb-1">
                  [SLOT 1.1: INSERT DETAILED DATA HARVESTING POLICIES HERE]
                </span>
                Specify telemetry parameters, server log retention timelines (e.g., standard 30-day Apache/Nginx access logs), and anonymous diagnostic aggregations.
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 rounded-none">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 bg-[#22b2ff] border border-black inline-block rounded-none" />
              <h2 className="font-arcade-header text-xl text-black uppercase">
                2.0 LOCAL STORAGE & CLIENT STATE RETENTION
              </h2>
            </div>
            <div className="font-arcade-mono text-xs text-zinc-800 leading-relaxed space-y-3">
              <p>
                Client state (including selected project filter masks, theme tokens, and audio preferences) is stored locally within the user client browser instance via localStorage or IndexedDB.
              </p>
              {/* Injection Target Box */}
              <div className="bg-[#f4f4f0] border-[2px] border-dashed border-black p-4 font-arcade-mono text-xs text-zinc-600 rounded-none">
                <span className="font-bold text-black block mb-1">
                  [SLOT 2.1: INSERT COOKIE & LOCAL STORAGE COMPLIANCE DISCLOSURE HERE]
                </span>
                State whether cookies are employed for authentication or analytics, and define opt-out protocols pursuant to GDPR and CCPA requirements.
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 rounded-none">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 bg-[#ff4444] border border-black inline-block rounded-none" />
              <h2 className="font-arcade-header text-xl text-black uppercase">
                3.0 THIRD-PARTY SERVICES & EDGE HOSTING
              </h2>
            </div>
            <div className="font-arcade-mono text-xs text-zinc-800 leading-relaxed space-y-3">
              <p>
                This application is deployed onto distributed edge networks (e.g. Vercel, Cloudflare, GitHub Pages). Network routing and DNS resolution are subject to the edge hosting vendor infrastructure policy.
              </p>
              {/* Injection Target Box */}
              <div className="bg-[#f4f4f0] border-[2px] border-dashed border-black p-4 font-arcade-mono text-xs text-zinc-600 rounded-none">
                <span className="font-bold text-black block mb-1">
                  [SLOT 3.1: INSERT THIRD-PARTY VENDOR SUBCONTRACTOR DISCLOSURES HERE]
                </span>
                List external APIs, CDNs, asset endpoints, and external repository links accessed during browser sessions.
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 rounded-none">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 bg-[#ff66cc] border border-black inline-block rounded-none" />
              <h2 className="font-arcade-header text-xl text-black uppercase">
                4.0 DATA CONTROLLER DISPATCH & INQUIRIES
              </h2>
            </div>
            <div className="font-arcade-mono text-xs text-zinc-800 leading-relaxed space-y-3">
              <p>
                Inquiries regarding data correction, telemetry records, or compliance certifications may be dispatched to the developer operations terminal.
              </p>
              {/* Injection Target Box */}
              <div className="bg-[#f4f4f0] border-[2px] border-dashed border-black p-4 font-arcade-mono text-xs text-zinc-600 rounded-none">
                <span className="font-bold text-black block mb-1">
                  [SLOT 4.1: INSERT DESIGNATED DATA PROTECTION OFFICER CONTACT DETAILS]
                </span>
                Provide legal physical entity address, registered electronic mailbox, and resolution timeline commitments.
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
