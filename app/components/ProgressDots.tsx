"use client";

interface ProgressDotsProps {
  total: number;
  current: number;
}

export default function ProgressDots({ total, current }: ProgressDotsProps) {
  return (
    <div className="flex gap-1.5 justify-center mb-5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
            i < current
              ? "bg-game-green shadow-[0_0_8px_#52C41A]"
              : i === current
              ? "bg-yellow shadow-[0_0_8px_#FFD93D] scale-125"
              : "bg-white/15"
          }`}
        />
      ))}
    </div>
  );
}
