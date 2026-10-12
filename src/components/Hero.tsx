"use client";

import { CATEGORIES } from "@/data/portfolioData";
import CategoryCard from "./CategoryCard";

interface HeroProps {
  selectedCategory: string | null;
  onSelectCategory: (id: string | null) => void;
}

export default function Hero({
  selectedCategory,
  onSelectCategory,
}: HeroProps) {
  const handleCategoryClick = (id: string) => {
    if (selectedCategory === id) {
      onSelectCategory(null);
    } else {
      onSelectCategory(id);
    }
  };

  return (
    <section className="w-full bg-[#f4f4f0] pt-10 pb-14 px-4 sm:px-6 lg:px-8 border-b-[3px] border-black rounded-none">
      <div className="max-w-7xl mx-auto">
        {/* Arcade Diagnostic Ticker Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-black text-white px-3 py-2 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-none font-arcade-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-[#22e277] border border-white inline-block rounded-none" />
            <span className="font-bold tracking-wider">
              CPU: 64-BIT // ARCHITECTURE: DETERMINISTIC // COMPILER: TURBOPACK
            </span>
          </div>
          <div className="flex items-center gap-4 text-zinc-300">
            <span>MEM: HEAP ALLOC OK</span>
            <span>FRAME TIME: 16.6MS</span>
            <span className="bg-[#ff4444] text-white px-1.5 py-0.5 font-bold border border-white">
              BUILD: READY
            </span>
          </div>
        </div>

        {/* Hero Header Box */}
        <div className="bg-white p-6 sm:p-10 border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-none mb-10">
          <div className="inline-block bg-[#22b2ff] text-black text-xs font-arcade-header px-3 py-1 border-[2px] border-black mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none">
            DEVELOPER PROFILE // DISPATCH TERMINAL
          </div>

          {/* Massive, Literal, Concrete Headline */}
          <h1 className="font-arcade-header text-3xl sm:text-5xl lg:text-6xl text-[#111111] leading-[1.05] tracking-tight uppercase mb-6">
            SOFTWARE SYSTEMS ARCHITECT & GAME DEVELOPER. PRODUCTION WEB INFRASTRUCTURE, SHADER PIPELINES, AND 2D/3D ENGINES.
          </h1>

          {/* Concrete, Literal Subtext */}
          <p className="font-arcade-mono text-sm sm:text-base text-zinc-900 leading-relaxed max-w-4xl border-l-[4px] border-black pl-4 py-1 mb-8">
            SPECIALIZED IN HIGH-CONCURRENCY EDGE APPLICATION ARCHITECTURE (NEXT.JS / TYPESCRIPT),
            PROCEDURAL REAL-TIME 3D SIMULATION (UNITY / C#), AND FRAME-ACCURATE 2D PLATFORM MECHANICS (GODOT / GDSCRIPT).
            WINNER OF SMART INDIA HACKATHON GRAND FINALE. CODE AND SCHEMATICS PUBLISHED BELOW.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-4 pt-2 border-t-[2px] border-black">
            <a
              href="#projects"
              className="bg-black text-white hover:bg-[#22e277] hover:text-black font-arcade-header text-sm sm:text-base px-6 py-3 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-none rounded-none inline-block text-center"
            >
              [INSPECT ALL PROJECTS]
            </a>

            <a
              href="#specs"
              className="bg-white text-black hover:bg-[#aa88ff] hover:text-black font-arcade-header text-sm sm:text-base px-6 py-3 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-none rounded-none inline-block text-center"
            >
              [SYSTEM SPECIFICATIONS]
            </a>

            {selectedCategory && (
              <button
                type="button"
                onClick={() => onSelectCategory(null)}
                className="bg-[#ff4444] text-white hover:bg-black font-arcade-mono font-bold text-xs px-4 py-3 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-none rounded-none cursor-pointer"
              >
                [RESET FILTER: SHOWING {selectedCategory.toUpperCase()}]
              </button>
            )}
          </div>
        </div>

        {/* Section Label */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-black rounded-none" />
            <h2 className="font-arcade-header text-lg sm:text-xl text-[#111111] tracking-wider">
              PROJECT CATEGORY INDEX
            </h2>
          </div>
          <span className="font-arcade-mono text-xs text-zinc-600 font-bold hidden sm:inline-block">
            CLICK CARD TO FILTER THE PROJECT GRID BELOW
          </span>
        </div>

        {/* Grid of 5 Colored Category Cards with Dotted Texture */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isSelected={selectedCategory === cat.id}
              onSelect={handleCategoryClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
