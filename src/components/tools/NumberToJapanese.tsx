"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import { numberToJapanese } from "@/lib/japanese-numerals";

const PRESETS = [7, 42, 2026, 10000, 123456789] as const;

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-emerald-900";

export function NumberToJapanese() {
  const [input, setInput] = useState("2026");

  const result = useMemo(() => {
    const trimmed = input.trim();
    if (!/^\d{1,12}$/.test(trimmed)) return null;
    return numberToJapanese(Number(trimmed));
  }, [input]);

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <label htmlFor="number-input" className="text-sm font-bold text-slate-700 dark:text-slate-300">
          Number (0 – 999,999,999,999)
        </label>
        <input
          id="number-input"
          inputMode="numeric"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="2026"
          className={inputClass}
        />
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setInput(String(preset))}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-300"
            >
              {preset.toLocaleString()}
            </button>
          ))}
        </div>
        {result === null ? (
          <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
            Enter a whole number between 0 and 999,999,999,999.
          </p>
        ) : null}
      </section>

      {result && (result.kanji || result.kana) ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <section className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                Kanji / 漢数字
              </h2>
              <CopyButton value={result.kanji} />
            </div>
            <p lang="ja" className="break-words text-3xl font-black text-slate-950 dark:text-white">
              {result.kanji}
            </p>
          </section>

          <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-black tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Kana / かな読み
              </h2>
              <CopyButton value={result.kana} />
            </div>
            <p lang="ja" className="break-words text-2xl font-bold text-slate-950 dark:text-white">
              {result.kana}
            </p>
          </section>
        </div>
      ) : null}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Quick reference</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700 dark:text-slate-300">
          {(
            [
              ["一", "いち", "1"],
              ["十", "じゅう", "10"],
              ["百", "ひゃく", "100"],
              ["千", "せん", "1,000"],
              ["万", "まん", "10,000"],
              ["億", "おく", "100,000,000"],
            ] as const
          ).map(([kanji, kana, value]) => (
            <span key={kanji}>
              <span lang="ja" className="font-black text-emerald-700 dark:text-emerald-400">{kanji}</span>{" "}
              {kana} · {value}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
