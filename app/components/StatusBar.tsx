"use client";

interface StatusBarProps {
  chapterIndex: number;
  totalChapters: number;
  score: number;
  buddy: string;
}

export default function StatusBar({ chapterIndex, totalChapters, score, buddy }: StatusBarProps) {
  const xpPct = (score / totalChapters) * 100;

  return (
    <div className="flex items-center gap-3 bg-white/[0.07] rounded-full px-4 py-2.5 mb-4">
      {/* Buddy */}
      <span className="text-3xl animate-bob select-none">{buddy}</span>

      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: totalChapters }).map((_, i) => (
          <span
            key={i}
            className={`text-xl transition-all duration-300 ${
              i < score ? "drop-shadow-[0_0_4px_gold]" : "opacity-25"
            }`}
          >
            ⭐
          </span>
        ))}
      </div>

      {/* XP bar */}
      <div className="flex-1">
        <div className="text-[0.65rem] font-extrabold uppercase tracking-wider text-white/50 mb-1">
          ⚡ Power
        </div>
        <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow to-orange rounded-full transition-all duration-500"
            style={{ width: `${xpPct}%` }}
          />
        </div>
      </div>

      {/* Chapter label */}
      <span className="text-xs font-extrabold text-white/40 whitespace-nowrap">
        {chapterIndex + 1} / {totalChapters}
      </span>
    </div>
  );
}
