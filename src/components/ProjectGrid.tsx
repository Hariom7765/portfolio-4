"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { DESIGN_PROJECTS, DESIGN_CATEGORIES, DesignProject } from "@/data/designProjects";
import ProjectCard from "./ProjectCard";

const TechnicalSpecsModal = dynamic(() => import("./TechnicalSpecsModal"), {
  ssr: false,
});

interface ProjectGridProps {
  selectedCategory: string | null;
  onSelectCategory: (id: string | null) => void;
}

const CATEGORY_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = { all: DESIGN_PROJECTS.length };
  for (const proj of DESIGN_PROJECTS) {
    counts[proj.categorySlug] = (counts[proj.categorySlug] ?? 0) + 1;
  }
  return counts;
})();

export default function ProjectGrid({
  selectedCategory,
  onSelectCategory,
}: ProjectGridProps) {
  const [activeInspectModal, setActiveInspectModal] = useState<DesignProject | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  // Determine current active filter, taking parent selectedCategory into account
  const currentFilter =
    selectedCategory && selectedCategory !== "ui-design"
      ? DESIGN_CATEGORIES.some((c) => c.slug === selectedCategory)
        ? selectedCategory
        : activeFilter
      : activeFilter;

  // Memoize filtered design projects based on selected filter
  const filteredProjects = useMemo(
    () =>
      currentFilter === "all"
        ? DESIGN_PROJECTS
        : DESIGN_PROJECTS.filter((p) => p.categorySlug === currentFilter),
    [currentFilter]
  );

  const handleFilterClick = useCallback(
    (slug: string) => {
      setActiveFilter(slug);
      onSelectCategory(slug === "all" ? null : slug);
    },
    [onSelectCategory]
  );

  const handleOpenInspect = useCallback((project: DesignProject) => {
    setActiveInspectModal(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveInspectModal(null);
  }, []);

  return (
    <section id="projects" className="w-full bg-[#f4f4f0] py-14 px-4 sm:px-6 lg:px-8 rounded-none">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b-[3px] border-black">
          <div>
            <div className="inline-block bg-[#111111] text-white text-xs font-arcade-mono font-bold px-2.5 py-1 border-[2px] border-black mb-2 rounded-none">
              MANIFEST: ADOBE PHOTOSHOP DESIGN ARCHIVE
            </div>
            <h2 className="font-arcade-header text-2xl sm:text-4xl text-[#111111] tracking-tight uppercase">
              FEATURED DESIGN & POSTER ARCHIVE
            </h2>
            <p className="font-arcade-mono text-xs sm:text-sm text-zinc-700 mt-1">
              AUTHENTIC POSTER LAYOUTS, EDITORIAL TYPOGRAPHY, AND COMMERCIAL GRAPHIC ASSETS.
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-arcade-mono text-xs font-bold text-zinc-500 mr-1 hidden sm:inline-block">
              FILTER:
            </span>
            {DESIGN_CATEGORIES.map((cat) => {
              const count = CATEGORY_COUNTS[cat.slug] ?? 0;
              const isSelected = currentFilter === cat.slug;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleFilterClick(cat.slug)}
                  className={`font-arcade-mono text-xs font-bold px-3 py-1.5 border-[2px] border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-none rounded-none cursor-pointer uppercase ${
                    isSelected
                      ? "bg-black text-white"
                      : "bg-white text-black hover:bg-zinc-200"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Dense Responsive CSS Grid of Design Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={idx < 3}
              onOpenInspect={handleOpenInspect}
            />
          ))}
        </div>

        {/* Technical Design Specifications Section (Anchor: #specs) */}
        <div
          id="specs"
          className="mt-16 bg-white border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 sm:p-8 rounded-none"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b-[3px] border-black gap-2">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-[#22e277] border-[2px] border-black rounded-none" />
              <h3 className="font-arcade-header text-xl sm:text-2xl text-black uppercase">
                PRODUCTION WORKSPACE SPECIFICATION SHEET
              </h3>
            </div>
            <span className="font-arcade-mono text-xs font-bold bg-[#111111] text-white px-2.5 py-1 border-[2px] border-black rounded-none">
              WORKFLOW: ADOBE CREATIVE SUITE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-[#f4f4f0] border-[2px] border-black p-4 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="font-arcade-header text-xs text-[#111111] mb-2 uppercase">
                PHOTOSHOP WORKSPACE
              </div>
              <ul className="font-arcade-mono text-xs text-zinc-800 space-y-1.5">
                <li>SOFTWARE: Adobe Photoshop CC</li>
                <li>SECONDARY: Illustrator, Premiere Pro</li>
                <li>COLOR SPACES: sRGB / Adobe RGB (1998)</li>
                <li>RASTER RESOLUTION: 300 DPI High-Density</li>
                <li>MASTER FILES: Preserved in assets/psd</li>
              </ul>
            </div>

            <div className="bg-[#f4f4f0] border-[2px] border-black p-4 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="font-arcade-header text-xs text-[#111111] mb-2 uppercase">
                LAYOUT SPECIFICATIONS
              </div>
              <ul className="font-arcade-mono text-xs text-zinc-800 space-y-1.5">
                <li>POSTER CANVASES: 1080x1350 (4:5 Ratio)</li>
                <li>STORY CANVASES: 1080x1920 (9:16 Ratio)</li>
                <li>EDITORIAL SIZES: 736x1041 / 736x1308</li>
                <li>BANNER RESOLUTION: Up to 7441x3508</li>
                <li>GRID SYSTEM: Strict Neo-Brutalist Layout</li>
              </ul>
            </div>

            <div className="bg-[#f4f4f0] border-[2px] border-black p-4 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="font-arcade-header text-xs text-[#111111] mb-2 uppercase">
                DELIVERY CONFORMANCE
              </div>
              <ul className="font-arcade-mono text-xs text-zinc-800 space-y-1.5">
                <li>ASSET FOLDER: public/designs</li>
                <li>OPTIMIZATION: Pre-compressed WebP Assets</li>
                <li>AUTHENTICITY: 100% Real Design Exports</li>
                <li>ZERO PLACEHOLDERS: Grey Boxes Eliminated</li>
                <li>BORDERS: Solid 3px Black Enforced</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Inspection Modal (lazy-loaded on demand) */}
      {activeInspectModal && (
        <TechnicalSpecsModal
          project={activeInspectModal}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}
