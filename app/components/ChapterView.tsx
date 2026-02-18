"use client";

import { useState } from "react";
import { Chapter } from "../data/chapters";
import { scenes } from "./Scenes";

interface ChapterViewProps {
  chapter: Chapter;
  chapterIndex: number;
  onAdvance: (correct: boolean) => void;
}

type AnswerState = "unanswered" | "correct" | "wrong";

export default function ChapterView({ chapter: ch, chapterIndex, onAdvance }: ChapterViewProps) {
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const Scene = scenes[chapterIndex];
  const letters = ["A", "B", "C", "D"];

  function handleChoice(idx: number, correct: boolean) {
    if (answerState !== "unanswered") return;
    setSelectedIndex(idx);
    setAnswerState(correct ? "correct" : "wrong");
  }

  function getChoiceClasses(idx: number, correct: boolean): string {
    const base =
      "flex items-center gap-3 px-4 py-3.5 rounded-2xl border-[2.5px] bg-white cursor-pointer font-bold text-[0.98rem] text-[#2c3e50] text-left transition-all duration-150 leading-snug w-full";
    if (answerState === "unanswered") {
      return `${base} border-[#e0e8f5] hover:border-[#4D9FEC] hover:bg-blue-50 hover:scale-[1.01]`;
    }
    if (correct) return `${base} border-game-green bg-green-50 animate-pop pointer-events-none`;
    if (idx === selectedIndex) return `${base} border-game-red bg-red-50 animate-shake pointer-events-none`;
    return `${base} border-[#e0e8f5] opacity-35 pointer-events-none`;
  }

  function getLetterClasses(idx: number, correct: boolean): string {
    const base =
      "w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shrink-0 transition-all duration-200 border-2";
    if (answerState === "unanswered") {
      return `${base} bg-[#f0f4ff] border-[#d0d8f0] text-[#5a6a9a]`;
    }
    if (correct) return `${base} bg-game-green border-game-green text-white`;
    if (idx === selectedIndex) return `${base} bg-game-red border-game-red text-white`;
    return `${base} bg-[#f0f4ff] border-[#d0d8f0] text-[#5a6a9a]`;
  }

  return (
    <>
      {/* Scene */}
      <div className="w-full overflow-hidden">
        <Scene />
      </div>

      {/* Concept pill */}
      <div className="flex items-center gap-2.5 px-5 pt-3">
        <span
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-white"
          style={{ background: ch.color }}
        >
          {ch.conceptEmoji} {ch.conceptName}
        </span>
      </div>

      <div className="px-5 pb-6 pt-4 space-y-4">
        {/* Buddy speech bubble */}
        <div className="relative bg-blue-50 rounded-2xl p-4 border-2 border-blue-100">
          <span className="absolute -top-4 left-3 text-2xl">{ch.buddy}</span>
          <p
            className="text-base leading-relaxed text-[#2c3e50] font-bold pt-1"
            dangerouslySetInnerHTML={{ __html: ch.buddySays }}
          />
        </div>

        {/* Definition box */}
        <div
          className="flex gap-3 items-start rounded-2xl p-4 border-l-4"
          style={{ background: `${ch.color}18`, borderLeftColor: ch.color }}
        >
          <span className="text-3xl shrink-0">{ch.defIcon}</span>
          <div>
            <div
              className="text-xs font-extrabold uppercase tracking-wider mb-1 opacity-70"
              style={{ color: ch.colorDark }}
            >
              What is it?
            </div>
            <p
              className="text-[0.95rem] leading-relaxed font-bold text-[#2c3e50]"
              dangerouslySetInnerHTML={{ __html: ch.defText }}
            />
          </div>
        </div>

        {/* Code block */}
        <div className="bg-[#1e2d45] rounded-2xl p-4 overflow-x-auto">
          <div className="flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-widest text-white/40 mb-2">
            <span>💻 {ch.codeTitle}</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <pre
            className="font-mono text-[clamp(0.82rem,2.5vw,0.95rem)] leading-7 text-[#e0e8f0] whitespace-pre-wrap break-words"
            dangerouslySetInnerHTML={{ __html: ch.code }}
          />
        </div>

        {/* Question */}
        <div>
          <div className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#1a1a2e]/40 mb-2">
            ❓ Your turn!
          </div>
          <p className="text-[1.05rem] leading-relaxed font-extrabold text-[#1a1a2e] mb-3">
            {ch.question}
          </p>

          {/* Optional question code */}
          {ch.questionCode && (
            <div className="bg-[#1e2d45] rounded-xl p-3 mb-3 overflow-x-auto">
              <pre className="font-mono text-sm leading-6 text-[#e0e8f0] whitespace-pre-wrap">
                {ch.questionCode}
              </pre>
            </div>
          )}

          {/* Choices */}
          <div className="flex flex-col gap-2.5">
            {ch.choices.map((opt, i) => (
              <button
                key={i}
                className={getChoiceClasses(i, opt.correct)}
                onClick={() => handleChoice(i, opt.correct)}
              >
                <span className={getLetterClasses(i, opt.correct)}>{letters[i]}</span>
                <span>{opt.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        {answerState !== "unanswered" && (
          <div
            className={`rounded-2xl p-4 text-[0.97rem] leading-relaxed font-bold animate-popIn ${
              answerState === "correct"
                ? "bg-green-50 border-2 border-green-200 text-green-900"
                : "bg-red-50 border-2 border-red-200 text-red-900"
            }`}
          >
            <span className="text-2xl float-left mr-2.5">{answerState === "correct" ? "🎉" : "🤔"}</span>
            <span
              dangerouslySetInnerHTML={{
                __html: answerState === "correct" ? ch.ok : ch.bad,
              }}
            />
          </div>
        )}

        {/* Next button */}
        {answerState !== "unanswered" && (
          <button
            onClick={() => onAdvance(answerState === "correct")}
            className="w-full py-4 rounded-2xl border-none font-fredoka text-lg text-[#1a1a2e] cursor-pointer shadow-[0_5px_0_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:shadow-[0_7px_0_rgba(0,0,0,0.2)] active:translate-y-0.5 active:shadow-[0_2px_0_rgba(0,0,0,0.18)] transition-all animate-popIn"
            style={{
              background: `linear-gradient(135deg, ${ch.color}, ${ch.colorDark})`,
            }}
          >
            {ch.nextLabel} →
          </button>
        )}
      </div>
    </>
  );
}
