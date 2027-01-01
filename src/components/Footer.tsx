import Link from "next/link";
import HazardBorder from "./HazardBorder";

export default function Footer() {
  return (
    <footer
      id="footer-contact"
      className="relative w-full bg-[#111111] text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-t-[3px] border-black rounded-none select-none"
    >
      {/* Absolute-positioned top border mimicking alternating yellow and black hazard blocks */}
      <HazardBorder />

      <div className="max-w-7xl mx-auto mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b-[3px] border-zinc-800 text-left">
          {/* Column 1: Designer Profile / System Ident */}
          <div className="flex flex-col gap-3 text-left">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-[#22e277] border border-white rounded-none shrink-0" />
              <span className="font-arcade-header text-white text-lg tracking-wider uppercase">
                HARI OM PANDEY
              </span>
            </div>
            <p className="font-mono text-xs text-zinc-400 leading-relaxed text-left">
              GRAPHIC DESIGNER & SYSTEMS ARCHITECT. PRODUCTION BRANDING, EDITORIAL TYPOGRAPHY, AND NEO-BRUTALIST INTERFACES.
            </p>
            <div className="inline-block bg-zinc-900 border-[2px] border-zinc-700 p-2 font-mono text-[11px] text-zinc-300 rounded-none text-left">
              TERMINAL: HOST gamedev77.me // STATUS: OK
            </div>
          </div>

          {/* Column 2: CONTACT DISPATCH (Terminal-Style Layout) */}
          <div className="flex flex-col gap-3 text-left">
            <div>
              <h3 className="font-mono font-bold text-sm text-[#22b2ff] tracking-wider border-b-2 border-[#22b2ff] pb-1 inline-block uppercase">
                CONTACT DISPATCH
              </h3>
            </div>
            <div className="flex flex-col gap-3.5 font-mono text-left">
              <div className="text-left">
                <span className="text-zinc-500 block text-[11px] font-bold tracking-wider uppercase">
                  ELECTRONIC MAIL:
                </span>
                <a
                  href="mailto:hariompandey7765@gmail.com"
                  className="text-white text-xs sm:text-sm hover:underline hover:text-[#22b2ff] block font-mono"
                >
                  hariompandey7765@gmail.com
                </a>
              </div>

              <div className="text-left">
                <span className="text-zinc-500 block text-[11px] font-bold tracking-wider uppercase">
                  CODE REPOSITORY:
                </span>
                <a
                  href="https://github.com/Hariom7765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-xs sm:text-sm hover:underline hover:text-[#22e277] block font-mono"
                >
                  github.com/Hariom7765
                </a>
              </div>

              <div className="text-left">
                <span className="text-zinc-500 block text-[11px] font-bold tracking-wider uppercase">
                  NETWORK DISPATCH:
                </span>
                <a
                  href="https://linkedin.com/in/hariom7765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-xs sm:text-sm hover:underline hover:text-[#22b2ff] block font-mono"
                >
                  linkedin.com/in/hariom7765
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Stacked Links: Governance & Legal */}
          <div className="flex flex-col gap-3 text-left">
            <div>
              <h3 className="font-mono font-bold text-sm text-[#ff66cc] tracking-wider border-b-2 border-[#ff66cc] pb-1 inline-block uppercase">
                DIRECTORY & POLICIES
              </h3>
            </div>
            <ul className="flex flex-col gap-2 font-mono text-xs text-left">
              <li>
                <Link
                  href="/#projects"
                  className="text-white hover:underline hover:text-[#22b2ff] block"
                >
                  [PROJECT DIRECTORY]
                </Link>
              </li>
              <li>
                <Link
                  href="/#specs"
                  className="text-white hover:underline hover:text-[#22e277] block"
                >
                  [SPECIFICATIONS]
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-zinc-400 hover:underline hover:text-white block"
                >
                  [PRIVACY POLICY]
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-zinc-400 hover:underline hover:text-white block"
                >
                  [TERMS OF SERVICE]
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Workspace Telemetry */}
          <div className="flex flex-col gap-3 text-left">
            <div>
              <h3 className="font-mono font-bold text-sm text-[#aa88ff] tracking-wider border-b-2 border-[#aa88ff] pb-1 inline-block uppercase">
                WORKSPACE METRICS
              </h3>
            </div>
            <div className="bg-black border-[2px] border-zinc-700 p-2.5 font-mono text-[11px] text-zinc-300 flex flex-col gap-1 rounded-none text-left">
              <div>DESIGN SUITE: PHOTOSHOP CC</div>
              <div>WEB RUNTIME: NEXT.JS 16</div>
              <div>STYLING: TAILWIND NEO-BRUTALIST</div>
              <div>DISPATCH: CLI COMPLIANT</div>
            </div>
          </div>
        </div>

        {/* Stacked List: Copyright & Compliance */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-400 text-left">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#22e277] inline-block rounded-none shrink-0" />
            <span className="font-bold text-white">
              COPYRIGHT 2026 // HARI OM PANDEY // ALL RIGHTS RESERVED
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-zinc-500">
            <span>TERMINAL INTERFACE REV 4.2</span>
            <span>NO EXTERNAL TRACKING</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
