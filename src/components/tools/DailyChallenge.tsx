"use client";

import { useState, useSyncExternalStore } from "react";
import {
  buildQuiz,
  loadAllKanjiEntries,
  type QuizQuestion,
} from "@/lib/study-data";
import {
  currentStreak,
  getServerStreakSnapshot,
  getServerTodaySnapshot,
  getStreakSnapshot,
  getTodaySnapshot,
  recordStudyDay,
  subscribeNoop,
  subscribeStreak,
} from "@/lib/daily-streak";
import type { QuizType } from "@/types/study";

function seedFrom(date: string): number {
  let hash = 2166136261;
  for (const char of date) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function rng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const PLAN: readonly { type: QuizType; count: number }[] = [
  { type: "kanjiToReading", count: 4 },
  { type: "readingToKanji", count: 3 },
  { type: "meaningToKanji", count: 3 },
];

export function DailyChallenge() {
  const days = useSyncExternalStore(
    subscribeStreak,
    getStreakSnapshot,
    getServerStreakSnapshot,
  );
  const today = useSyncExternalStore(
    subscribeNoop,
    getTodaySnapshot,
    getServerTodaySnapshot,
  );
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const streak = currentStreak(days, today);
  const completedToday = Boolean(today && days.includes(today));
  const current = questions[index];

  async function start() {
    setBusy(true);
    const entries = await loadAllKanjiEntries();
    const seed = seedFrom(today || "2026-01-01");
    const built = PLAN.flatMap(({ type, count }, group) =>
      buildQuiz(entries, type, count, rng(seed + group)),
    ).map((question, position) => ({
      ...question,
      id: `daily-${today}-${position}`,
    }));
    const shuffleRandom = rng(seed + 99);
    const shuffled = [...built].sort(() => shuffleRandom() - 0.5);
    setQuestions(shuffled);
    setIndex(0);
    setChoice(null);
    setScore(0);
    setDone(false);
    setBusy(false);
  }

  function choose(option: number) {
    if (choice !== null || !current) return;
    setChoice(option);
    if (current.options[option] === current.answer) setScore((value) => value + 1);
  }

  function next() {
    if (!current) return;
    if (index + 1 >= questions.length) {
      setDone(true);
      if (today) recordStudyDay(today);
      return;
    }
    setIndex(index + 1);
    setChoice(null);
  }

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
              {today || "Today"} · 10 questions
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-950 dark:text-white">
              Daily kanji challenge
            </h2>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              A fresh mix of readings and meanings every day. Finish it to keep
              your streak alive.
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black text-emerald-800 dark:text-emerald-300">
              {streak}
            </p>
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
              day streak
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={start}
            disabled={busy}
            className="rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 dark:bg-emerald-600"
          >
            {busy ? "Preparing…" : questions.length ? "Restart challenge" : "Start today's challenge →"}
          </button>
          {completedToday ? (
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-slate-950 dark:text-emerald-300">
              ✓ Completed today
            </span>
          ) : null}
        </div>
      </section>

      {done ? (
        <section aria-live="polite" className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-black tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            Result / 結果
          </p>
          <p className="mt-2 text-4xl font-black text-slate-950 dark:text-white">
            {score} <span className="text-xl text-slate-500">/ {questions.length}</span>
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Today is saved to your study streak. Come back tomorrow for a new set.
          </p>
        </section>
      ) : null}

      {current ? (
        <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-black text-emerald-700 dark:text-emerald-400">
              Q{index + 1} / {questions.length}
            </p>
            <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
              Score: {score}
            </p>
          </div>
          <p
            lang={current.promptLang === "ja" ? "ja" : undefined}
            className="text-2xl font-black text-slate-950 dark:text-white"
          >
            {current.prompt}
          </p>
          <div className="grid gap-2">
            {current.options.map((option, position) => {
              const reveal = choice !== null;
              const correct = option === current.answer;
              const chosen = choice === position;
              return (
                <button
                  key={`${option}-${position}`}
                  type="button"
                  onClick={() => choose(position)}
                  disabled={reveal}
                  className={`rounded-lg border px-4 py-3 text-left text-sm font-semibold transition-colors disabled:cursor-default ${
                    reveal && correct
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
                      : reveal && chosen
                        ? "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200"
                        : "border-slate-300 text-slate-800 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-200"
                  }`}
                >
                  <span lang="ja">{option}</span>
                  {reveal && correct ? (
                    <span className="ml-2 text-xs font-bold">✓ {current.meaning}</span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p lang="ja" className="text-sm text-slate-600 dark:text-slate-400">
              {current.kanji} · {current.reading} · {current.meaning}
            </p>
            <button
              type="button"
              onClick={next}
              disabled={choice === null}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white disabled:opacity-40 dark:bg-white dark:text-slate-950"
            >
              {index + 1 === questions.length ? "Finish →" : "Next →"}
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
