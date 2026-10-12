import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#111111] text-white border-b-[3px] border-black rounded-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand and 16x16 Pixel Art Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#22e277]"
        >
          {/* 16x16 Pixel Art Logo Container */}
          <div
            className="w-10 h-10 bg-black border-[3px] border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] flex items-center justify-center p-1 rounded-none select-none shrink-0"
            title="16x16 Pixel Art Favicon/Logo"
            aria-label="16x16 Pixel-Art Arcade Logo"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 16 16"
              className="shape-rendering-crispEdges"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* 16x16 pixel-art arcade invader glyph */}
              <rect x="3" y="1" width="10" height="2" fill="#22e277" />
              <rect x="2" y="3" width="12" height="6" fill="#22e277" />
              <rect x="4" y="4" width="2" height="2" fill="#111111" />
              <rect x="10" y="4" width="2" height="2" fill="#111111" />
              <rect x="1" y="6" width="2" height="5" fill="#22e277" />
              <rect x="13" y="6" width="2" height="5" fill="#22e277" />
              <rect x="3" y="9" width="10" height="2" fill="#22e277" />
              <rect x="3" y="11" width="2" height="3" fill="#22e277" />
              <rect x="11" y="11" width="2" height="3" fill="#22e277" />
              <rect x="6" y="11" width="4" height="2" fill="#22e277" />
            </svg>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-arcade-header text-lg sm:text-xl text-white tracking-wider">
                ARCADE_DEV
              </span>
              <span className="hidden sm:inline-block bg-[#22e277] text-black text-[10px] font-bold px-1.5 py-0.5 border border-black rounded-none">
                REV 4.0
              </span>
            </div>
            <span className="text-[10px] text-zinc-400 font-mono tracking-widest hidden md:inline-block">
              SYSTEM PORTFOLIO // 16x16 FAVICON ACTIVE
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-2 sm:gap-4 font-arcade-header text-xs sm:text-sm tracking-wider">
          <Link
            href="/#projects"
            className="px-3 py-1.5 bg-[#111111] text-white hover:bg-[#22b2ff] hover:text-black border-[2px] border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-none"
          >
            PROJECTS
          </Link>
          <Link
            href="/#categories"
            className="px-3 py-1.5 bg-[#111111] text-white hover:bg-[#aa88ff] hover:text-black border-[2px] border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-none hidden sm:inline-block"
          >
            CATEGORIES
          </Link>
          <Link
            href="/#specs"
            className="px-3 py-1.5 bg-[#111111] text-white hover:bg-[#22e277] hover:text-black border-[2px] border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-none hidden md:inline-block"
          >
            SPECS
          </Link>
          <Link
            href="/privacy"
            className="px-2.5 py-1.5 bg-[#111111] text-zinc-300 hover:text-white hover:bg-zinc-800 border-[2px] border-zinc-500 rounded-none text-xs hidden lg:inline-block"
          >
            PRIVACY
          </Link>
          <Link
            href="/terms"
            className="px-2.5 py-1.5 bg-[#111111] text-zinc-300 hover:text-white hover:bg-zinc-800 border-[2px] border-zinc-500 rounded-none text-xs hidden lg:inline-block"
          >
            TERMS
          </Link>
          <a
            href="#footer-contact"
            className="px-3 py-1.5 bg-[#ff4444] text-black border-[2px] border-black shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-none"
          >
            CONTACT
          </a>
        </nav>
      </div>
    </header>
  );
}
