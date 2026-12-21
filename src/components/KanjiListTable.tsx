"use client";

import { useState } from "react";
import Link from "next/link";
import { RubifiedWord } from "@/components/RubifiedWord";
import { kanjiHref } from "@/lib/site";

export interface KanjiListRow {
  character: string;
  strokes: number;
  meanings: string[];
  onyomi: string[];
  kunyomi: string[];
  examples: readonly { word: string; reading: string; meaning: string }[];
}

export function KanjiListTable({ rows }: { rows: readonly KanjiListRow[] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLocaleLowerCase();

  const filtered = needle
    ? rows.filter((row) =>
        [
          row.character,
          ...row.meanings,
          ...row.onyomi,
          ...row.kunyomi,
          ...row.examples.map((example) => example.word),
        ]
          .join(" ")
          .toLocaleLowerCase()
          .includes(needle),
      )
    : rows;

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          Filter this list
        </span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try 日, sun, or にち…"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-emerald-900"
        />
      </label>

      <p className="text-sm text-slate-600 dark:text-slate-400">
        Showing {filtered.length} of {rows.length} kanji
      </p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-black tracking-wider text-slate-500 uppercase dark:border-slate-700 dark:text-slate-400">
              <th className="px-4 py-3">Kanji</th>
              <th className="px-4 py-3">Readings</th>
              <th className="px-4 py-3">Meaning</th>
              <th className="px-4 py-3 text-right">Strokes</th>
              <th className="px-4 py-3">Examples</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr
                key={row.character}
                className="border-b border-slate-100 last:border-0 dark:border-slate-800"
              >
                <td className="px-4 py-3">
                  <Link
                    href={kanjiHref(row.character)}
                    lang="ja"
                    className="text-3xl font-black text-slate-950 hover:text-emerald-700 dark:text-white dark:hover:text-emerald-400"
                  >
                    {row.character}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <p lang="ja" className="font-semibold text-slate-800 dark:text-slate-200">
                    {row.onyomi.join("、") || "—"}
                  </p>
                  <p lang="ja" className="mt-0.5 text-emerald-700 dark:text-emerald-400">
                    {row.kunyomi.join("、") || "—"}
                  </p>
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                  {row.meanings.slice(0, 4).join(", ")}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-slate-600 dark:text-slate-400">
                  {row.strokes}
                </td>
                <td className="px-4 py-3">
                  <ul className="flex flex-col gap-1">
                    {row.examples.slice(0, 2).map((example, index) => (
                      <li key={`${row.character}-${example.word}-${index}`}>
                        <RubifiedWord
                          word={example.word}
                          reading={example.reading}
                          className="text-sm font-bold text-slate-900 dark:text-white"
                        />
                        <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                          {example.meaning}
                        </span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
          No kanji match that search.
        </p>
      ) : null}
    </div>
  );
}
