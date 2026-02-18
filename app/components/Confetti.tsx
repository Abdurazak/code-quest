"use client";

import { useEffect, useState } from "react";

interface Piece {
  id: number;
  left: string;
  bg: string;
  width: string;
  height: string;
  borderRadius: string;
  duration: string;
  delay: string;
}

export default function Confetti() {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    const colors = ["#FFD93D", "#FF6B35", "#FF6B9D", "#52C41A", "#4D9FEC", "#9B59B6"];
    const newPieces: Piece[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      bg: colors[Math.floor(Math.random() * colors.length)],
      width: `${6 + Math.random() * 8}px`,
      height: `${6 + Math.random() * 8}px`,
      borderRadius: Math.random() > 0.5 ? "50%" : "2px",
      duration: `${2 + Math.random() * 2}s`,
      delay: `${Math.random()}s`,
    }));
    setPieces(newPieces);

    const timer = setTimeout(() => setPieces([]), 4500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="fixed pointer-events-none z-50 animate-fall"
          style={{
            left: p.left,
            top: "-20px",
            width: p.width,
            height: p.height,
            background: p.bg,
            borderRadius: p.borderRadius,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </>
  );
}
