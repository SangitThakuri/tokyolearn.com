"use client";

import { useState } from "react";

function seededOrder(length: number, seed: string): number[] {
  let value = 2166136261;
  for (const char of seed) {
    value ^= char.charCodeAt(0);
    value = Math.imul(value, 16777619);
  }
  const order = Array.from({ length }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index--) {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    const swap = value % (index + 1);
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  return order;
}

/** Reassemble a shuffled Japanese sentence from its parts. */
export function SentenceBuilder({
  sentence,
  parts,
}: {
  sentence: string;
  parts: readonly string[];
}) {
  const [order, setOrder] = useState<number[]>(() =>
    seededOrder(parts.length, sentence),
  );
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const answer = parts.join("");
  const built = picked.map((index) => parts[index]).join("");
  const correct = built === answer;

  function pick(index: number) {
    if (checked || picked.includes(index)) return;
    setPicked([...picked, index]);
  }

  function undo() {
    if (checked) return;
    setPicked(picked.slice(0, -1));
  }

  function check() {
    setChecked(true);
  }

  function reset() {
    setPicked([]);
    setChecked(false);
    setOrder(seededOrder(parts.length, `${sentence}-${Date.now()}`));
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
      <p className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
        Build the sentence / 文を組み立てる
      </p>
      <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-lg border border-emerald-200 bg-white p-3 dark:border-emerald-800 dark:bg-slate-950/50">
        {picked.length === 0 ? (
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Tap the parts below in the right order…
          </span>
        ) : (
          <span lang="ja" className="text-base font-bold text-slate-950 dark:text-white">
            {built}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {order.map((index) => (
          <button
            key={index}
            type="button"
            onClick={() => pick(index)}
            disabled={picked.includes(index) || checked}
            lang="ja"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 transition-colors hover:border-emerald-600 disabled:opacity-40 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          >
            {parts[index]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={check}
          disabled={picked.length !== parts.length || checked}
          className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-40 dark:bg-emerald-600"
        >
          Check
        </button>
        <button
          type="button"
          onClick={undo}
          disabled={picked.length === 0 || checked}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-40 dark:border-slate-600 dark:text-slate-300"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 dark:border-slate-600 dark:text-slate-300"
        >
          Try again
        </button>
      </div>
      {checked ? (
        <p aria-live="polite" className={`text-sm font-bold ${correct ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400"}`}>
          {correct ? "✓ Correct!" : `Answer: ${answer}`}
        </p>
      ) : null}
    </div>
  );
}
