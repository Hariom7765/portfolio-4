"use client";

import { memo } from "react";
import Image from "next/image";
import { DesignProject } from "@/data/designProjects";

interface ProjectCardProps {
  project: DesignProject;
  onOpenInspect: (project: DesignProject) => void;
  priority?: boolean;
}

function ProjectCard({
  project,
  onOpenInspect,
  priority = false,
}: ProjectCardProps) {
  return (
    <article className="flex flex-col bg-white rounded-none border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform duration-100 overflow-hidden">
      {/* Top Image Container with Next.js Image Component */}
      <div className="relative w-full aspect-[4/5] bg-black overflow-hidden rounded-none border-b-[3px] border-black select-none">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top border-b-[3px] border-black rounded-none"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "low"}
          decoding="async"
        />
        {/* Top-Right Format Indicator */}
        <div className="absolute top-2.5 right-2.5 z-10">
          <span className="font-arcade-mono text-[10px] font-bold px-2 py-0.5 bg-black text-white border-[2px] border-white rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            [{project.format}]
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="flex flex-col flex-1 p-5 justify-between">
        <div>
          {/* Header Row: Category Badge and Tool */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className="font-arcade-mono text-[10px] font-bold px-2 py-0.5 border-[2px] border-black text-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase"
              style={{ backgroundColor: project.categoryColor }}
            >
              {project.category}
            </span>

            <span className="font-arcade-mono text-[10px] font-bold px-2 py-0.5 bg-black text-white border-[2px] border-black rounded-none">
              {project.tool}
            </span>
          </div>

          {/* Bold Title */}
          <h3 className="font-arcade-header text-lg sm:text-xl text-black tracking-tight leading-tight mb-3 uppercase">
            {project.title}
          </h3>

          {/* Real Export Metadata */}
          <div className="bg-[#f4f4f0] border-[2px] border-black p-2.5 mb-4 rounded-none font-arcade-mono text-[11px] text-zinc-900 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-zinc-600 font-bold uppercase">FILE:</span>
              <span className="font-bold truncate max-w-[170px]" title={project.fileName}>
                {project.fileName}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-600 font-bold uppercase">CANVAS:</span>
              <span className="font-bold">{project.resolution}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-3 border-t-[2px] border-black flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpenInspect(project)}
            className="flex-1 bg-black text-white hover:bg-[#22b2ff] hover:text-black font-arcade-header text-xs py-2 px-3 border-[2px] border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-none rounded-none text-center cursor-pointer uppercase"
          >
            [INSPECT POSTER]
          </button>

          <a
            href={project.image}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black hover:bg-[#22e277] font-arcade-mono font-bold text-xs py-2 px-3 border-[2px] border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-none rounded-none text-center inline-block uppercase"
          >
            [RAW]
          </a>
        </div>
      </div>
    </article>
  );
}

export default memo(ProjectCard);
