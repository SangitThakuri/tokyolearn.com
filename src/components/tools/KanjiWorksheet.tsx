"use client";

import { useState } from "react";
import { loadKanji, primaryReading } from "@/lib/study-data";
import { LEVELS } from "@/lib/site";
import type { JlptLevel } from "@/types/japanese";

interface Row {
  character: string;
  reading: string;
  meaning: string;
  strokes: number;
}

const COUNTS = [10, 20, 30] as const;
const buttonClass =
  "rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-emerald-600 dark:border-slate-700 dark:text-slate-300";

export function KanjiWorksheet() {
  const [level, setLevel] = useState<JlptLevel>("N5");
  const [count, setCount] = useState<(typeof COUNTS)[number]>(10);
  const [rows, setRows] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);

  async function generate() {
    setBusy(true);
    const entries = await loadKanji(level);
    const picked = [...entries].sort(() => Math.random() - 0.5).slice(0, count);
    setRows(
      picked.map((entry) => ({
        character: entry.character,
        reading: primaryReading(entry),
        meaning: entry.meanings.slice(0, 2).join(", "),
        strokes: entry.strokes,
      })),
    );
    setBusy(false);
  }

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm print:hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose level">
            {LEVELS.map((candidate) => (
              <button
                key={candidate}
                type="button"
                aria-pressed={level === candidate}
                onClick={() => setLevel(candidate)}
                className={`rounded-full border px-3 py-1.5 text-sm font-bold ${
                  level === candidate
                    ? "border-emerald-700 bg-emerald-700 text-white dark:bg-emerald-600"
                    : "border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                {candidate}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Number of kanji">
            {COUNTS.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={count === value}
                onClick={() => setCount(value)}
                className={buttonClass}
              >
                {value} kanji
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={generate}
            disabled={busy}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50 dark:bg-emerald-600"
          >
            {busy ? "Building…" : "Generate worksheet →"}
          </button>
          {rows.length > 0 ? (
            <button type="button" onClick={() => window.print()} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
              Print
            </button>
          ) : null}
        </div>
      </section>

      {rows.length > 0 ? (
        <section className="flex flex-col gap-3">
          <div className="print:hidden">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">Your worksheet</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Write each character in the blank grid, then check the reading and meaning.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-4">
            {rows.map((row, index) => (
              <li key={`${row.character}-${index}`} className="break-inside-avoid rounded-xl border border-slate-200 bg-white p-4 print:border-slate-400 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-start justify-between gap-2">
                  <span lang="ja" className="text-4xl font-black text-slate-950 dark:text-white">{row.character}</span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{row.strokes} strokes</span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((cell) => (
                    <span key={cell} className="aspect-square border border-dashed border-slate-300 print:border-slate-400 dark:border-slate-700" />
                  ))}
                </div>
                <p lang="ja" className="mt-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">{row.reading}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{row.meaning}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
