"use client";

import Image from "next/image";
import { useEffect } from "react";
import { DesignProject } from "@/data/designProjects";

interface TechnicalSpecsModalProps {
  project: DesignProject | null;
  onClose: () => void;
}

export default function TechnicalSpecsModal({
  project,
  onClose,
}: TechnicalSpecsModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 sm:p-6 select-none"
    >
      <div className="relative w-full max-w-4xl bg-[#f4f4f0] border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-none overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Title Bar */}
        <div className="bg-[#111111] text-white px-4 py-3 flex items-center justify-between border-b-[3px] border-black rounded-none">
          <div className="flex items-center gap-2 truncate">
            <div
              className="w-3.5 h-3.5 border border-white rounded-none shrink-0"
              style={{ backgroundColor: project.categoryColor }}
            />
            <span className="font-arcade-header text-xs sm:text-sm tracking-wider truncate uppercase">
              DESIGN_VIEWER // {project.title}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="bg-[#ff4444] text-white hover:bg-white hover:text-black font-arcade-mono font-bold text-xs px-2.5 py-1 border-[2px] border-white active:translate-x-[2px] active:translate-y-[2px] rounded-none cursor-pointer shrink-0"
          >
            [CLOSE ESC]
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex flex-col gap-6">
          {/* Main Inspection View */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Poster Preview Container with border-b-[3px] border-black and border */}
            <div className="relative w-full aspect-[4/5] bg-black border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-none overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-contain border-b-[3px] border-black rounded-none"
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Technical Specifications Matrix */}
            <div className="flex flex-col gap-4">
              {/* Category & Format */}
              <div className="flex items-center gap-2">
                <span
                  className="font-arcade-mono text-xs font-bold px-2 py-0.5 border-[2px] border-black text-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase"
                  style={{ backgroundColor: project.categoryColor }}
                >
                  {project.category}
                </span>
                <span className="font-arcade-mono text-xs font-bold px-2 py-0.5 bg-black text-white border-[2px] border-black rounded-none">
                  [{project.format} FILE]
                </span>
              </div>

              {/* Title */}
              <div>
                <h2 className="font-arcade-header text-2xl sm:text-3xl text-black uppercase leading-tight">
                  {project.title}
                </h2>
                <div className="font-arcade-mono text-xs text-zinc-600 mt-1">
                  SOURCE WORKSPACE: ADOBE PHOTOSHOP
                </div>
              </div>

              {/* Concrete Technical Specs Matrix */}
              <div className="bg-white border-[2px] border-black p-4 rounded-none shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <div className="font-arcade-header text-xs text-black mb-3 tracking-wide uppercase">
                  EXPORT SPECIFICATIONS:
                </div>

                <div className="grid grid-cols-1 gap-2.5 font-arcade-mono text-xs">
                  <div className="flex items-center justify-between border-b border-zinc-300 pb-1.5">
                    <span className="text-zinc-600 font-bold uppercase">FILE NAME:</span>
                    <span className="font-bold text-black text-right truncate max-w-[220px]" title={project.fileName}>
                      {project.fileName}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-zinc-300 pb-1.5">
                    <span className="text-zinc-600 font-bold uppercase">RESOLUTION:</span>
                    <span className="font-bold text-black">{project.resolution}</span>
                  </div>

                  <div className="flex items-center justify-between border-b border-zinc-300 pb-1.5">
                    <span className="text-zinc-600 font-bold uppercase">PIXEL WIDTH:</span>
                    <span className="font-bold text-black">{project.width} PX</span>
                  </div>

                  <div className="flex items-center justify-between border-b border-zinc-300 pb-1.5">
                    <span className="text-zinc-600 font-bold uppercase">PIXEL HEIGHT:</span>
                    <span className="font-bold text-black">{project.height} PX</span>
                  </div>

                  <div className="flex items-center justify-between border-b border-zinc-300 pb-1.5">
                    <span className="text-zinc-600 font-bold uppercase">FORMAT:</span>
                    <span className="font-bold text-black">{project.format}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-600 font-bold uppercase">SOFTWARE:</span>
                    <span className="font-bold text-black">{project.tool}</span>
                  </div>
                </div>
              </div>

              {/* Direct Path Notice */}
              <div className="bg-[#f4f4f0] border-[2px] border-black p-3 rounded-none font-arcade-mono text-xs text-zinc-800">
                <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1">
                  PUBLIC ASSET PATH:
                </div>
                <div className="font-mono text-[11px] break-all bg-white p-1.5 border border-black">
                  {project.image}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={project.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-black text-white hover:bg-[#22b2ff] hover:text-black font-arcade-header text-xs py-2.5 px-3 border-[2px] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-none text-center inline-block uppercase"
                >
                  [OPEN FULL SIZE IN NEW TAB]
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="bg-white text-black hover:bg-zinc-200 font-arcade-mono font-bold text-xs py-2.5 px-4 border-[2px] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-none cursor-pointer uppercase"
                >
                  [CLOSE]
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
