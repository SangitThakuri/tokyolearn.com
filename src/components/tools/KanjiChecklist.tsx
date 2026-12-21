"use client";

import { useState } from "react";
import Link from "next/link";
import { loadKanji } from "@/lib/study-data";
import { LEVELS } from "@/lib/site";
import type { JlptLevel } from "@/types/japanese";

interface Row {
  character: string;
  reading: string;
  meaning: string;
}

function toRows(entries: Awaited<ReturnType<typeof loadKanji>>): Row[] {
  return entries.map((entry) => ({
    character: entry.character,
    reading: [...entry.onyomi.slice(0, 1), ...entry.kunyomi.slice(0, 1)].join(" / "),
    meaning: entry.meanings.slice(0, 2).join(", "),
  }));
}

const buttonClass =
  "rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-emerald-600 dark:border-slate-700 dark:text-slate-300";

export function KanjiChecklist({
  initialLevel,
  initialRows,
}: {
  initialLevel: JlptLevel;
  initialRows: Row[];
}) {
  const [level, setLevel] = useState<JlptLevel>(initialLevel);
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [checked, setChecked] = useState<ReadonlySet<string>>(new Set());
  const [loading, setLoading] = useState(false);

  async function changeLevel(next: JlptLevel) {
    setLevel(next);
    setChecked(new Set());
    if (next === initialLevel) {
      setRows(initialRows);
      return;
    }
    setLoading(true);
    const entries = await loadKanji(next);
    setRows(toRows(entries));
    setLoading(false);
  }

  function toggle(character: string) {
    const next = new Set(checked);
    if (next.has(character)) next.delete(character);
    else next.add(character);
    setChecked(next);
  }

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm print:hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose level">
          {LEVELS.map((candidate) => (
            <button
              key={candidate}
              type="button"
              aria-pressed={level === candidate}
              onClick={() => changeLevel(candidate)}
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
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setChecked(new Set(rows.map((row) => row.character)))} className={buttonClass}>
            Check all
          </button>
          <button type="button" onClick={() => setChecked(new Set())} className={buttonClass}>
            Clear
          </button>
          <button type="button" onClick={() => window.print()} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white dark:bg-emerald-600">
            Print checklist
          </button>
          <span className="text-sm font-semibold text-slate-600 dark:text-slate-400" aria-live="polite">
            {checked.size} / {rows.length} reviewed
          </span>
        </div>
      </section>

      <div className="hidden print:block">
        <h2 className="text-2xl font-black">JLPT {level} kanji checklist</h2>
        <p className="mt-1 text-sm">Name: ______________________   Date: ______________________</p>
      </div>

      {loading ? (
        <p className="text-sm text-slate-600 dark:text-slate-400">Loading level…</p>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row) => (
            <li key={row.character}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 print:border-slate-300 print:bg-white dark:border-slate-800 dark:bg-slate-900">
                <input
                  type="checkbox"
                  checked={checked.has(row.character)}
                  onChange={() => toggle(row.character)}
                  className="mt-2 size-4 accent-emerald-700 print:accent-black"
                />
                <span className="flex flex-col">
                  <span lang="ja" className="text-2xl font-black text-slate-950 dark:text-white">
                    {row.character}
                  </span>
                  <span lang="ja" className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {row.reading}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">{row.meaning}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs text-slate-500 print:hidden dark:text-slate-500">
        Checkboxes reset when you reload. The full list is always available in the{" "}
        <Link href={`/jlpt/${level.toLowerCase()}/kanji/`} className="font-bold text-emerald-700 dark:text-emerald-400">
          {level} kanji list
        </Link>
        .
      </p>
    </div>
  );
}
