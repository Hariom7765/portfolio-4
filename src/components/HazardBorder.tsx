export default function HazardBorder() {
  return (
    <div
      className="absolute top-0 left-0 right-0 h-4 border-b-[3px] border-black select-none pointer-events-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, #facc15 0px, #facc15 20px, #000000 20px, #000000 40px)",
      }}
      aria-hidden="true"
    />
  );
}
