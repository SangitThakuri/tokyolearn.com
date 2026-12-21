"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import {
  currentStreak,
  getServerStreakSnapshot,
  getServerTodaySnapshot,
  getStreakSnapshot,
  getTodaySnapshot,
  longestStreak,
  subscribeNoop,
  subscribeStreak,
  toggleStudyDay,
} from "@/lib/daily-streak";

function offsetDate(date: string, offset: number): string {
  const [year, month, day] = date.split("-").map(Number);
  const value = new Date(year, month - 1, day);
  value.setDate(value.getDate() + offset);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
}

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"] as const;

export function StreakTracker() {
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

  const done = new Set(days);
  const streak = currentStreak(days, today);
  const best = longestStreak(days);
  const weekCount = today
    ? Array.from({ length: 7 }, (_, index) => offsetDate(today, -index)).filter((day) => done.has(day)).length
    : 0;

  const daysShown = today
    ? Array.from({ length: 35 }, (_, index) => offsetDate(today, index - 34))
    : [];

  return (
    <div className="flex flex-col gap-5">
      <section className="grid gap-3 sm:grid-cols-3">
        {[
          ["Current streak", `${streak} days`],
          ["Longest streak", `${best} days`],
          ["Last 7 days", `${weekCount} / 7`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-black tracking-wider text-slate-500 uppercase dark:text-slate-400">{label}</p>
            <p className="mt-1 text-3xl font-black text-emerald-700 dark:text-emerald-400">{value}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">Last five weeks</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Tap a day to mark it as studied. Your streak counts consecutive days
            ending today or yesterday.
          </p>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {WEEKDAYS.map((day, index) => (
            <span key={index} className="text-center text-xs font-black text-slate-500 dark:text-slate-400">
              {day}
            </span>
          ))}
          {daysShown.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => toggleStudyDay(day)}
              aria-pressed={done.has(day)}
              aria-label={`${day}${done.has(day) ? ", studied" : ", not studied"}`}
              title={day}
              className={`aspect-square rounded-lg border text-xs font-bold transition-colors ${
                done.has(day)
                  ? "border-emerald-700 bg-emerald-700 text-white dark:bg-emerald-600"
                  : "border-slate-200 bg-slate-50 text-slate-500 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400"
              } ${day === today ? "ring-2 ring-emerald-400 ring-offset-1 dark:ring-offset-slate-900" : ""}`}
            >
              {Number(day.slice(-2))}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Build the habit</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Ten minutes a day beats two hours on Sunday. Pair this tracker with the{" "}
          <Link href="/tools/daily-challenge/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
            daily challenge
          </Link>{" "}
          to get a ready-made session and an automatic checkmark.
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
          Stored locally at <code>tokyolearn:daily:v1</code>. No account, no sync.
        </p>
      </section>
    </div>
  );
}
