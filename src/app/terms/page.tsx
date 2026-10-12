import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TERMS OF SERVICE // ARCADE SYSTEMS",
  description: "Intellectual property terms, code licensing, and liability limitations ready for copy injection.",
};

export default function TermsPage() {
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
          <div className="inline-block bg-[#22e277] text-black text-xs font-arcade-header px-2.5 py-1 border-[2px] border-black mb-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none">
            TERMS REGISTRY // DOCUMENT REF 0x8A
          </div>
          <h1 className="font-arcade-header text-3xl sm:text-4xl text-black uppercase mb-3">
            TERMS OF SERVICE & SOURCE USAGE
          </h1>
          <div className="font-arcade-mono text-xs text-zinc-700 space-y-1">
            <div>STATUS: SCAFFOLD READY FOR FORMAL LEGAL COPY</div>
            <div>GOVERNING REVISION: 4.0.0</div>
            <div>LICENSE MODEL: MIT / APACHE 2.0 FOR OPEN DEMOS</div>
          </div>
        </div>

        {/* Notice Box */}
        <div className="bg-[#ffd700] border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 mb-8 rounded-none font-arcade-mono text-xs text-black">
          <span className="font-bold uppercase">[SYSTEM NOTICE: TERMS COPY INJECTION TARGET]</span>
          <p className="mt-1">
            Insert commercial terms, warranty disclaimers, and game engine licensing requirements into the designated injection slots below.
          </p>
        </div>

        {/* Scaffolded Content Sections */}
        <div className="space-y-6">
          {/* Section 1 */}
          <section className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 rounded-none">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 bg-[#aa88ff] border border-black inline-block rounded-none" />
              <h2 className="font-arcade-header text-xl text-black uppercase">
                1.0 ACCEPTABLE USE & INTERFACE ACCESS
              </h2>
            </div>
            <div className="font-arcade-mono text-xs text-zinc-800 leading-relaxed space-y-3">
              <p>
                Access to this developer terminal and project demonstrations is provided strictly for evaluation, technical portfolio review, and engineering inspection purposes.
              </p>
              {/* Injection Target Box */}
              <div className="bg-[#f4f4f0] border-[2px] border-dashed border-black p-4 font-arcade-mono text-xs text-zinc-600 rounded-none">
                <span className="font-bold text-black block mb-1">
                  [SLOT 1.1: INSERT ACCEPTABLE USE RESTRICTIONS & BOT POLICY HERE]
                </span>
                Document automated crawler limits, rate limiting thresholds on demonstration APIs, and security testing boundaries.
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 rounded-none">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 bg-[#ff4444] border border-black inline-block rounded-none" />
              <h2 className="font-arcade-header text-xl text-black uppercase">
                2.0 INTELLECTUAL PROPERTY & CODE RIGHTS
              </h2>
            </div>
            <div className="font-arcade-mono text-xs text-zinc-800 leading-relaxed space-y-3">
              <p>
                All proprietary game logic, shader files, custom Godot mechanics, and hackathon architectures remain the exclusive property of the developer unless explicitly designated under an open-source license.
              </p>
              {/* Injection Target Box */}
              <div className="bg-[#f4f4f0] border-[2px] border-dashed border-black p-4 font-arcade-mono text-xs text-zinc-600 rounded-none">
                <span className="font-bold text-black block mb-1">
                  [SLOT 2.1: INSERT DETAILED CODEBASE RE-DISTRIBUTION & ATTRIBUTION CLAUSES]
                </span>
                Define conditions under which game prototypes, C# Unity packages, and Next.js repositories may be cloned, modified, or commercially adapted.
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 rounded-none">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 bg-[#22b2ff] border border-black inline-block rounded-none" />
              <h2 className="font-arcade-header text-xl text-black uppercase">
                3.0 DISCLAIMER OF WARRANTIES & LIABILITY LIMIT
              </h2>
            </div>
            <div className="font-arcade-mono text-xs text-zinc-800 leading-relaxed space-y-3">
              <p>
                Code demonstrations and live deployments are provided on an AS-IS and AS-AVAILABLE basis without warranty of any kind, express or implied.
              </p>
              {/* Injection Target Box */}
              <div className="bg-[#f4f4f0] border-[2px] border-dashed border-black p-4 font-arcade-mono text-xs text-zinc-600 rounded-none">
                <span className="font-bold text-black block mb-1">
                  [SLOT 3.1: INSERT STANDARD UCC / STATUTORY WARRANTY DISCLAIMER TEXT]
                </span>
                Include explicit caps on financial liability and disclaim consequential damages from running experimental game prototypes or local WebAssembly scripts.
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 rounded-none">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 bg-[#ff66cc] border border-black inline-block rounded-none" />
              <h2 className="font-arcade-header text-xl text-black uppercase">
                4.0 MODIFICATION & TERMINATION CLAUSE
              </h2>
            </div>
            <div className="font-arcade-mono text-xs text-zinc-800 leading-relaxed space-y-3">
              <p>
                The developer reserves the right to suspend or deprecate live endpoints, demo instances, or portfolio repositories at any time without advance warning.
              </p>
              {/* Injection Target Box */}
              <div className="bg-[#f4f4f0] border-[2px] border-dashed border-black p-4 font-arcade-mono text-xs text-zinc-600 rounded-none">
                <span className="font-bold text-black block mb-1">
                  [SLOT 4.1: INSERT DISPUTE RESOLUTION AND ARBITRATION PROVISIONS]
                </span>
                Specify governing state or national jurisdiction and binding arbitration terms if required.
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
