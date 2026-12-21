"use client";

import { useState } from "react";
import Link from "next/link";

interface FinderQuestion {
  question: string;
  ja: string;
  options: readonly { label: string; score: number }[];
}

const QUESTIONS: readonly FinderQuestion[] = [
  {
    question: "Can you read hiragana and katakana?",
    ja: "ひらがな・カタカナは読めますか？",
    options: [
      { label: "Not yet — I am starting from zero", score: 0 },
      { label: "Yes, but slowly", score: 1 },
      { label: "Yes, comfortably", score: 2 },
    ],
  },
  {
    question: "Roughly how many kanji can you recognise?",
    ja: "漢字はどのくらい読めますか？",
    options: [
      { label: "Very few (under 50)", score: 1 },
      { label: "Around 50–150", score: 2 },
      { label: "Around 150–400", score: 3 },
      { label: "More than 400", score: 4 },
    ],
  },
  {
    question: "Can you understand 私は学生です without translating?",
    ja: "「私は学生です」は訳さずに理解できますか？",
    options: [
      { label: "No, I need a translation", score: 1 },
      { label: "Yes, simple sentences like this", score: 2 },
      { label: "Yes, and longer sentences too", score: 3 },
    ],
  },
  {
    question: "What is your main goal right now?",
    ja: "今の目標は何ですか？",
    options: [
      { label: "Travel Japanese and the basics", score: 1 },
      { label: "Pass JLPT N5 or N4", score: 2 },
      { label: "Pass JLPT N3 or N2", score: 3 },
      { label: "Advanced reading and JLPT N1", score: 4 },
    ],
  },
];

function levelFor(average: number): string {
  if (average < 1.2) return "absolute-beginner";
  if (average < 2) return "N5";
  if (average < 2.7) return "N4";
  if (average < 3.4) return "N3";
  return "N2";
}

const PLANS: Record<string, { title: string; level: "N5" | "N4" | "N3" | "N2"; steps: string[] }> = {
  "absolute-beginner": {
    title: "Start with the scripts",
    level: "N5",
    steps: [
      "Learn hiragana first, then katakana, using the interactive charts with audio.",
      "Practise the kana quiz until you can read every character instantly.",
      "Then begin the N5 kanji list at five characters a day.",
    ],
  },
  N5: {
    title: "Build the N5 foundation",
    level: "N5",
    steps: [
      "Work through the 84 N5 kanji with flashcards and daily review.",
      "Learn the core particles は, が, を, に and で on the grammar page.",
      "Take one timed practice paper a week and review every miss.",
    ],
  },
  N4: {
    title: "Consolidate N4",
    level: "N4",
    steps: [
      "Keep N5 kanji in your flashcard rotation while adding N4 characters.",
      "Study ている, ながら and たり〜たり with example sentences.",
      "Read graded stories daily and check unknown kanji with the highlighter.",
    ],
  },
  N3: {
    title: "Push into N3",
    level: "N3",
    steps: [
      "Focus on reading speed: one timed passage a day from the exam bank.",
      "Learn けれど, のに, ば and hearsay そうだ in context.",
      "Shadow short sentences aloud to improve listening and intonation.",
    ],
  },
  N2: {
    title: "Advanced practice",
    level: "N2",
    steps: [
      "Use the text analyzer on real Japanese and review the N2 kanji mix.",
      "Study concession patterns like にもかかわらず and ものの.",
      "Take full mock runs and track section accuracy over time.",
    ],
  },
};

export function LevelFinder() {
  const [answers, setAnswers] = useState<number[]>([]);
  const answered = answers.length === QUESTIONS.length;
  const average = answered
    ? answers.reduce((sum, value) => sum + value, 0) / QUESTIONS.length
    : 0;
  const result = answered ? PLANS[levelFor(average)] : null;

  function answer(index: number) {
    if (answered) return;
    setAnswers([...answers, index]);
  }

  function reset() {
    setAnswers([]);
  }

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        Four quick questions, no sign-up. Pick what feels closest — there are no
        wrong answers.
      </p>

      <ol className="flex flex-col gap-4">
        {QUESTIONS.map((item, index) => {
          const answeredHere = answers[index] !== undefined;
          return (
            <li
              key={item.question}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-black tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                Question {index + 1} / {QUESTIONS.length}
              </p>
              <h2 className="mt-1 font-bold text-slate-950 dark:text-white">{item.question}</h2>
              <p lang="ja" className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                {item.ja}
              </p>
              <div className="mt-3 grid gap-2">
                {item.options.map((option, optionIndex) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => answer(optionIndex)}
                    disabled={answeredHere}
                    className={`rounded-lg border px-4 py-2.5 text-left text-sm font-semibold transition-colors disabled:cursor-default ${
                      answeredHere && answers[index] === optionIndex
                        ? "border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
                        : "border-slate-300 text-slate-800 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </li>
          );
        })}
      </ol>

      {result ? (
        <section aria-live="polite" className="flex flex-col gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-900 dark:bg-emerald-950/30">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                Your starting point
              </p>
              <p className="mt-1 text-3xl font-black text-slate-950 dark:text-white">
                {result.title}
              </p>
            </div>
            <button type="button" onClick={reset} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 dark:border-slate-600 dark:text-slate-300">
              Retake
            </button>
          </div>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {result.steps.map((step) => (
              <li key={step}>{step.trim()}</li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <Link href={`/jlpt/${result.level.toLowerCase()}/`} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white dark:bg-emerald-600">
              Open {result.level} hub →
            </Link>
            <Link href={`/jlpt/${result.level.toLowerCase()}/grammar/`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 dark:border-slate-600 dark:text-slate-300">
              Grammar points
            </Link>
            <Link href="/tools/daily-challenge/" className="text-sm font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
              Daily challenge →
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
