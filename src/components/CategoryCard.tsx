import { memo } from "react";
import { Category } from "@/data/portfolioData";

interface CategoryCardProps {
  category: Category;
  isSelected?: boolean;
  onSelect?: (id: string) => void;
}

function CategoryCard({
  category,
  isSelected,
  onSelect,
}: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect && onSelect(category.id)}
      className={`group relative text-left p-5 rounded-none border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-none focus:outline-none focus:ring-2 focus:ring-black cursor-pointer flex flex-col justify-between min-h-[160px] ${
        isSelected ? "ring-4 ring-black" : ""
      }`}
      style={{
        backgroundColor: category.color,
        backgroundImage: "radial-gradient(#000000 1px, transparent 1px)",
        backgroundSize: "10px 10px",
      }}
    >
      {/* Top Header Row with Category Badge and Count Badge */}
      <div className="flex items-start justify-between gap-2">
        <span className="bg-black text-white text-[11px] font-arcade-mono font-bold px-2 py-1 border-[2px] border-black rounded-none shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
          CAT_{category.slug.toUpperCase()}
        </span>

        <span className="bg-white text-black text-xs font-arcade-header px-2.5 py-1 border-[2px] border-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          {category.countText}
        </span>
      </div>

      {/* Center / Bottom Info Box */}
      <div className="mt-4 bg-white/95 border-[2px] border-black p-2.5 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="font-arcade-header text-black text-base tracking-tight leading-none mb-1">
          {category.name}
        </h3>
        <p className="font-arcade-mono text-[11px] text-zinc-800 leading-tight">
          {category.description}
        </p>

        {/* Stack chips */}
        <div className="mt-2 flex flex-wrap gap-1">
          {category.stack.map((item, idx) => (
            <span
              key={idx}
              className="bg-black text-white text-[9px] font-arcade-mono font-bold px-1.5 py-0.5 rounded-none"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

export default memo(CategoryCard);
