"use client";

import { useState } from "react";
import { chapters } from "../data/chapters";
import StatusBar from "./StatusBar";
import ProgressDots from "./ProgressDots";
import ChapterView from "./ChapterView";
import CompletionScreen from "./CompletionScreen";

export default function Game() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [fadeKey, setFadeKey] = useState(0); // forces re-mount for transition

  const chapter = chapters[chapterIndex];

  function handleAdvance(correct: boolean) {
    const newScore = correct ? score + 1 : score;
    if (chapterIndex + 1 >= chapters.length) {
      setScore(newScore);
      setDone(true);
    } else {
      setScore(newScore);
      setFadeKey((k) => k + 1);
      setChapterIndex((i) => i + 1);
    }
  }

  function handleRestart() {
    setChapterIndex(0);
    setScore(0);
    setDone(false);
    setFadeKey((k) => k + 1);
  }

  return (
    <main className="min-h-screen bg-game-bg overflow-x-hidden">
      {/* Animated background blobs */}
      <div
        className="fixed w-96 h-96 rounded-full blur-[60px] opacity-15 animate-drift pointer-events-none"
        style={{ background: "#4D9FEC", top: "-10%", left: "-10%" }}
      />
      <div
        className="fixed w-80 h-80 rounded-full blur-[60px] opacity-15 pointer-events-none"
        style={{
          background: "#FF6B9D",
          top: "30%",
          right: "-8%",
          animation: "drift 11s ease-in-out infinite alternate",
        }}
      />
      <div
        className="fixed w-72 h-72 rounded-full blur-[60px] opacity-15 pointer-events-none"
        style={{
          background: "#FFD93D",
          bottom: "10%",
          left: "5%",
          animation: "drift 9s ease-in-out infinite alternate",
        }}
      />

      <div className="max-w-2xl mx-auto px-4 pt-5 pb-16 relative z-10">
        {/* Header */}
        <header className="text-center mb-5">
          <h1
            className="font-fredoka leading-none"
            style={{
              fontSize: "clamp(2.4rem, 7vw, 3.6rem)",
              color: "#FFD93D",
              textShadow: "0 4px 0 #b8920a, 0 0 40px rgba(255,217,61,0.4)",
            }}
          >
            🚀 CodeQuest
          </h1>
          <p className="text-xs font-extrabold uppercase tracking-widest text-white/50 mt-1">
            Learn to code through adventure!
          </p>
        </header>

        {/* Status + progress (hidden on completion) */}
        {!done && (
          <>
            <StatusBar
              chapterIndex={chapterIndex}
              totalChapters={chapters.length}
              score={score}
              buddy={chapter.buddy}
            />
            <ProgressDots total={chapters.length} current={chapterIndex} />
          </>
        )}

        {/* Card */}
        <div
          key={fadeKey}
          className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_0_rgba(0,0,0,0.25),0_20px_60px_rgba(0,0,0,0.4)] animate-popIn"
        >
          {done ? (
            <CompletionScreen score={score} onRestart={handleRestart} />
          ) : (
            <ChapterView
              chapter={chapter}
              chapterIndex={chapterIndex}
              onAdvance={handleAdvance}
            />
          )}
        </div>
      </div>
    </main>
  );
}
