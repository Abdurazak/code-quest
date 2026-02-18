"use client";

import { chapters } from "../data/chapters";
import Confetti from "./Confetti";

interface CompletionScreenProps {
  score: number;
  onRestart: () => void;
}

export default function CompletionScreen({ score, onRestart }: CompletionScreenProps) {
  const total = chapters.length;
  const pct = Math.round((score / total) * 100);
  const medal = pct === 100 ? "🏆" : pct >= 80 ? "🥇" : pct >= 60 ? "🥈" : "🥉";
  const msg =
    pct === 100
      ? "You got every single question right! You're a coding superstar! 🌟"
      : "Great job adventuring through CodeQuest! Keep practicing and you'll be a coding master! 💪";

  return (
    <>
      <Confetti />
      {/* Banner */}
      <svg width="100%" height={80} viewBox="0 0 700 80" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="winbg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFD93D" />
            <stop offset="50%" stopColor="#FF6B35" />
            <stop offset="100%" stopColor="#FF6B9D" />
          </linearGradient>
        </defs>
        <rect width={700} height={80} fill="url(#winbg)" />
        <text
          x={350}
          y={50}
          textAnchor="middle"
          fontFamily="Fredoka One, cursive"
          fontSize={30}
          fill="white"
        >
          🎉 Quest Complete! 🎉
        </text>
      </svg>

      <div className="p-6 text-center">
        <span className="text-8xl block mb-3 animate-spin">{medal}</span>
        <div
          className="font-fredoka text-5xl mb-2"
          style={{ color: "#FFD93D", textShadow: "0 3px 0 #b8920a" }}
        >
          {score} / {total}
        </div>
        <p className="text-base text-[#4a4a6a] leading-relaxed mb-5 font-bold">{msg}</p>

        {/* Concept badges */}
        <div className="flex flex-wrap gap-2 justify-center mb-5">
          {chapters.map((ch) => (
            <span
              key={ch.conceptName}
              className="px-3.5 py-2 rounded-full text-xs font-extrabold text-white"
              style={{ background: ch.color }}
            >
              {ch.conceptEmoji} {ch.conceptName}
            </span>
          ))}
        </div>

        <p className="text-sm text-[#6a5a8a] mb-5 font-bold">
          🦊 Byte says:{" "}
          <em>&quot;I couldn&apos;t have done it without you! Let&apos;s go on another quest someday!&quot;</em>
        </p>

        <button
          onClick={onRestart}
          className="px-8 py-3.5 rounded-full border-none font-fredoka text-lg text-white cursor-pointer shadow-[0_5px_0_rgba(0,0,0,0.25)] hover:-translate-y-0.5 hover:shadow-[0_7px_0_rgba(0,0,0,0.25)] transition-all"
          style={{ background: "linear-gradient(135deg,#4D9FEC,#9B59B6)" }}
        >
          🔄 Play Again!
        </button>
      </div>
    </>
  );
}
