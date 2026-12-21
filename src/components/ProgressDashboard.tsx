"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  getProgressSnapshot,
  getServerProgressSnapshot,
  importProgress,
  subscribeProgress,
} from "@/lib/study-progress";
import {
  currentStreak,
  getNowSnapshot,
  getServerNowSnapshot,
  getServerStreakSnapshot,
  getServerTodaySnapshot,
  getStreakSnapshot,
  getTodaySnapshot,
  longestStreak,
  subscribeNoop,
  subscribeStreak,
} from "@/lib/daily-streak";

export function ProgressDashboard() {
  const progress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot,
  );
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
  const now = useSyncExternalStore(
    subscribeNoop,
    getNowSnapshot,
    getServerNowSnapshot,
  );
  const [message, setMessage] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const decks = Object.entries(progress.flashcards);
  const reviews = decks.reduce((sum, [, deck]) => sum + deck.reviewed, 0);
  const ratings = decks.flatMap(([, deck]) => Object.values(deck.ratings));
  const mastered = ratings.filter((rating) => rating === "mastered").length;
  const good = ratings.filter((rating) => rating === "good").length;
  const again = ratings.filter((rating) => rating === "again").length;
  const due = Object.values(progress.srs).filter(
    (card) => card.dueAt <= now,
  ).length;
  const examBests = Object.values(progress.exams.best).sort(
    (a, b) => b.date - a.date,
  );
  const streak = currentStreak(days, today);
  const best = longestStreak(days);

  function exportProgress() {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tokyolearn-progress-${today || "export"}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Progress exported.");
  }

  async function onImport(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      importProgress(await file.text());
      setMessage("Progress imported. Reloading with your saved data…");
      window.setTimeout(() => window.location.reload(), 600);
    } catch {
      setMessage("That file could not be read as progress data.");
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Cards due now", String(due)],
          ["Study streak", `${streak} days`],
          ["Total reviews", String(reviews)],
          ["Cards mastered", String(mastered)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-black tracking-wider text-slate-500 uppercase dark:text-slate-400">{label}</p>
            <p className="mt-1 text-3xl font-black text-emerald-700 dark:text-emerald-400">{value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">Your study at a glance</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase dark:text-slate-400">Flashcards</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {mastered} mastered · {good} good · {again} to review
            </p>
            <Link href="/practice/flashcards?level=n5" className="mt-1 inline-block text-sm font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
              Review a deck →
            </Link>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase dark:text-slate-400">Streak</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              Current {streak} · longest {best} days
            </p>
            <Link href="/tools/daily-challenge/" className="mt-1 inline-block text-sm font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
              Daily challenge →
            </Link>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase dark:text-slate-400">Exams</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {examBests.length} papers with a best score
            </p>
            <Link href="/exams/" className="mt-1 inline-block text-sm font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
              Exam bank →
            </Link>
          </div>
        </div>
      </section>

      {examBests.length > 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">Recent exam results</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {examBests.slice(0, 6).map((result) => (
              <li key={result.paperId} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-4 py-2 text-sm dark:bg-slate-950/50">
                <Link href={`/exams/${result.paperId}/`} className="font-bold text-slate-900 hover:underline dark:text-white">
                  {result.paperId}
                </Link>
                <span className="font-bold text-emerald-700 dark:text-emerald-400">
                  {result.percent}% · {result.correct}/{result.total}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">Back up your progress</h2>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Nothing is uploaded. Export a JSON copy, or import one on another
          browser to continue where you left off.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={exportProgress} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white dark:bg-emerald-600">
            Export progress
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 dark:border-slate-600 dark:text-slate-300">
            Import progress
          </button>
          <input ref={fileRef} type="file" accept="application/json" onChange={onImport} className="sr-only" aria-label="Import progress JSON" />
        </div>
        {message ? <p role="status" className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">{message}</p> : null}
      </section>
    </div>
  );
}
