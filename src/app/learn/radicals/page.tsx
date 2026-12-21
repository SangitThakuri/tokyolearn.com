import type { Metadata } from "next";
import Link from "next/link";
import { allKanji } from "@/lib/data.server";
import { kanjiHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kanji radicals — the building blocks",
  description:
    "Browse the most common kanji radicals with counts and example characters from the JLPT N5–N1 datasets.",
  alternates: { canonical: "/learn/radicals/" },
};

interface RadicalSummary {
  character: string;
  label: string | undefined;
  count: number;
  examples: string[];
}

const radicalMap = new Map<string, RadicalSummary>();

for (const kanji of allKanji) {
  const character = kanji.radicals[0];
  if (!character) continue;
  const entry = radicalMap.get(character) ?? {
    character,
    label: kanji.radicals[1],
    count: 0,
    examples: [],
  };
  entry.count += 1;
  if (entry.examples.length < 6 && !entry.examples.includes(kanji.character)) {
    entry.examples.push(kanji.character);
  }
  radicalMap.set(character, entry);
}

const radicals = [...radicalMap.values()]
  .sort((a, b) => b.count - a.count || a.character.localeCompare(b.character))
  .slice(0, 30);

export default function RadicalsPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-slate-600 dark:text-slate-400">
        <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/learn/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Learn</Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900 dark:text-white">Radicals</span>
      </nav>

      <header className="flex flex-col gap-3">
        <p className="text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
          部首 · Radicals
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Kanji building blocks
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Radicals are the components that give kanji their shape and often a
          hint of their meaning. These are the most common ones across all
          {allKanji.length.toLocaleString()} JLPT kanji — tap an example to see the
          full entry.
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {radicals.map((radical) => (
          <li
            key={radical.character}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-3">
              <span
                lang="ja"
                className="grid size-14 place-items-center rounded-xl bg-emerald-50 text-3xl font-black text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                {radical.character}
              </span>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {radical.label ?? "Radical"}
                </p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {radical.count} kanji
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {radical.examples.map((example) => (
                <Link
                  key={example}
                  href={kanjiHref(example)}
                  lang="ja"
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-lg font-bold text-slate-900 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-white dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                >
                  {example}
                </Link>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
