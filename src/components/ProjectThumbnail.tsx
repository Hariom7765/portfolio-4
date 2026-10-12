"use client";

import Image from "next/image";

interface ProjectThumbnailProps {
  image: string;
  title: string;
  categoryColor: string;
  format?: string;
  priority?: boolean;
}

export default function ProjectThumbnail({
  image,
  title,
  categoryColor,
  format = "PNG",
  priority = false,
}: ProjectThumbnailProps) {
  return (
    <div className="relative w-full aspect-[4/5] bg-black overflow-hidden rounded-none border-b-[3px] border-black select-none">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-top border-b-[3px] border-black rounded-none"
        priority={priority}
      />
      <div className="absolute top-2.5 right-2.5 z-10">
        <span
          className="font-arcade-mono text-[10px] font-bold px-2 py-0.5 border-[2px] border-black text-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase"
          style={{ backgroundColor: categoryColor }}
        >
          [{format}]
        </span>
      </div>
    </div>
  );
}
