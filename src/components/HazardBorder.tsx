export default function HazardBorder() {
  return (
    <div
      className="absolute top-0 left-0 right-0 h-4 border-b-[3px] border-black overflow-hidden flex select-none pointer-events-none"
      aria-hidden="true"
    >
      <div className="flex w-[200vw] shrink-0">
        {Array.from({ length: 180 }).map((_, index) => (
          <div
            key={index}
            className={`h-4 w-5 shrink-0 rounded-none ${
              index % 2 === 0 ? "bg-[#facc15]" : "bg-[#000000]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
