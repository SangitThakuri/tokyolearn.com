"use client";

import { useState } from "react";
import { PronounceButton } from "@/components/PronounceButton";

interface ConjugationGroup {
  id: string;
  label: string;
  sample: string;
  meaning: string;
  forms: readonly { name: string; ja: string; en: string }[];
}

const GROUPS: readonly ConjugationGroup[] = [
  {
    id: "godan",
    label: "五段 · Godan",
    sample: "書く",
    meaning: "to write",
    forms: [
      { name: "Dictionary", ja: "書く", en: "write / will write" },
      { name: "Polite (ます)", ja: "書きます", en: "writes (polite)" },
      { name: "Negative", ja: "書かない", en: "does not write" },
      { name: "Te-form", ja: "書いて", en: "write and…" },
      { name: "Past", ja: "書いた", en: "wrote" },
      { name: "Conditional (ば)", ja: "書けば", en: "if one writes" },
      { name: "Volitional", ja: "書こう", en: "let's write" },
      { name: "Ongoing", ja: "書いている", en: "is writing" },
    ],
  },
  {
    id: "ichidan",
    label: "上一段 · Ichidan",
    sample: "食べる",
    meaning: "to eat",
    forms: [
      { name: "Dictionary", ja: "食べる", en: "eat / will eat" },
      { name: "Polite (ます)", ja: "食べます", en: "eats (polite)" },
      { name: "Negative", ja: "食べない", en: "does not eat" },
      { name: "Te-form", ja: "食べて", en: "eat and…" },
      { name: "Past", ja: "食べた", en: "ate" },
      { name: "Conditional (ば)", ja: "食べれば", en: "if one eats" },
      { name: "Volitional", ja: "食べよう", en: "let's eat" },
      { name: "Ongoing", ja: "食べている", en: "is eating" },
    ],
  },
  {
    id: "suru",
    label: "変格 · する",
    sample: "する",
    meaning: "to do",
    forms: [
      { name: "Dictionary", ja: "する", en: "do / will do" },
      { name: "Polite (ます)", ja: "します", en: "does (polite)" },
      { name: "Negative", ja: "しない", en: "does not do" },
      { name: "Te-form", ja: "して", en: "do and…" },
      { name: "Past", ja: "した", en: "did" },
      { name: "Conditional (ば)", ja: "すれば", en: "if one does" },
      { name: "Volitional", ja: "しよう", en: "let's do" },
      { name: "Ongoing", ja: "している", en: "is doing" },
    ],
  },
  {
    id: "kuru",
    label: "変格 · 来る",
    sample: "来る",
    meaning: "to come",
    forms: [
      { name: "Dictionary", ja: "来る", en: "come / will come" },
      { name: "Polite (ます)", ja: "来ます", en: "comes (polite)" },
      { name: "Negative", ja: "来ない", en: "does not come" },
      { name: "Te-form", ja: "来て", en: "come and…" },
      { name: "Past", ja: "来た", en: "came" },
      { name: "Conditional (ば)", ja: "来れば", en: "if one comes" },
      { name: "Volitional", ja: "来よう", en: "let's come" },
      { name: "Ongoing", ja: "来ている", en: "is coming" },
    ],
  },
  {
    id: "iku",
    label: "例外 · 行く",
    sample: "行く",
    meaning: "to go (irregular te/past)",
    forms: [
      { name: "Dictionary", ja: "行く", en: "go / will go" },
      { name: "Polite (ます)", ja: "行きます", en: "goes (polite)" },
      { name: "Negative", ja: "行かない", en: "does not go" },
      { name: "Te-form", ja: "行って", en: "go and…" },
      { name: "Past", ja: "行った", en: "went" },
      { name: "Conditional (ば)", ja: "行けば", en: "if one goes" },
      { name: "Volitional", ja: "行こう", en: "let's go" },
      { name: "Ongoing", ja: "行っている", en: "is going" },
    ],
  },
];

export function VerbConjugation() {
  const [active, setActive] = useState(GROUPS[0].id);
  const group = GROUPS.find((item) => item.id === active) ?? GROUPS[0];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Verb group">
        {GROUPS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === active}
            onClick={() => setActive(item.id)}
            className={`rounded-full border px-3 py-1.5 text-sm font-bold ${
              item.id === active
                ? "border-emerald-700 bg-emerald-700 text-white dark:bg-emerald-600"
                : "border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
              Base verb
            </p>
            <p lang="ja" className="mt-1 text-3xl font-black text-slate-950 dark:text-white">
              {group.sample}
              <span className="ml-3 text-base font-semibold text-slate-600 dark:text-slate-400">
                {group.meaning}
              </span>
            </p>
          </div>
          <PronounceButton text={group.sample} compact label="Listen" />
        </div>
      </section>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[520px] text-left">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-black tracking-wider text-slate-500 uppercase dark:border-slate-700 dark:text-slate-400">
              <th className="px-4 py-3">Form</th>
              <th className="px-4 py-3">Japanese</th>
              <th className="px-4 py-3">Use</th>
            </tr>
          </thead>
          <tbody>
            {group.forms.map((form) => (
              <tr key={form.name} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                <td className="px-4 py-3 text-sm font-bold text-slate-800 dark:text-slate-200">{form.name}</td>
                <td lang="ja" className="px-4 py-3 text-xl font-black text-slate-950 dark:text-white">{form.ja}</td>
                <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{form.en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-500">
        Godan verbs change the final kana of their row; ichidan verbs drop る
        before adding the ending. する, 来る and 行く are irregular.
      </p>
    </div>
  );
}
