"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import { dateToJapanese } from "@/lib/japanese-numerals";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-emerald-900";

const ERAS = [
  ["令和", "れいわ", "2019-05-01"],
  ["平成", "へいせい", "1989-01-08"],
  ["昭和", "しょうわ", "1926-12-25"],
  ["大正", "たいしょう", "1912-07-30"],
  ["明治", "めいじ", "1868-01-25"],
] as const;

export function DateConverter() {
  const [date, setDate] = useState("");

  const result = useMemo(() => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
    const [year, month, day] = date.split("-").map(Number);
    return dateToJapanese(year, month, day);
  }, [date]);

  function useToday() {
    const now = new Date();
    setDate(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <label htmlFor="date-input" className="text-sm font-bold text-slate-700 dark:text-slate-300">
          Gregorian date
        </label>
        <input
          id="date-input"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className={inputClass}
        />
        <div>
          <button
            type="button"
            onClick={useToday}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-300"
          >
            Use today
          </button>
        </div>
        {result === null ? (
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
            Choose a date to see its Japanese era and kanji notation.
          </p>
        ) : null}
      </section>

      {result ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <section className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                Japanese date / 和暦
              </h2>
              <CopyButton value={result.fullKanji} />
            </div>
            <p lang="ja" className="break-words text-3xl font-black text-slate-950 dark:text-white">
              {result.fullKanji}
            </p>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
              {result.era} {result.eraYear}年 · {date}
            </p>
          </section>

          <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-black tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Reading / 読み方
              </h2>
              <CopyButton value={result.fullKana} />
            </div>
            <p lang="ja" className="break-words text-2xl font-bold text-slate-950 dark:text-white">
              {result.fullKana}
            </p>
          </section>
        </div>
      ) : null}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Era start dates</h2>
        <ul className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2 dark:text-slate-300">
          {ERAS.map(([name, kana, start]) => (
            <li key={name} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950/50">
              <span lang="ja" className="font-bold">{name} <span className="font-normal text-slate-500">{kana}</span></span>
              <span className="tabular-nums text-slate-600 dark:text-slate-400">{start}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">
          Dates before 1868-01-25 are shown in Gregorian years. Year one is
          written 元 (がん).
        </p>
      </section>
    </div>
  );
}
