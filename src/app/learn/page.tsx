import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learn Japanese — guided paths",
  description:
    "Start with hiragana and katakana, learn radicals and particles, then read short graded stories — all free and browser-based.",
  alternates: { canonical: "/learn/" },
};

const paths = [
  {
    href: "/learn/hiragana/",
    mark: "あ",
    title: "Hiragana",
    ja: "ひらがな",
    description: "The 46 basic sounds. Learn the gojūon, dakuten and yōon with audio.",
  },
  {
    href: "/learn/katakana/",
    mark: "ア",
    title: "Katakana",
    ja: "カタカナ",
    description: "Loanwords and foreign names, one square character at a time.",
  },
  {
    href: "/learn/radicals/",
    mark: "氵",
    title: "Radicals",
    ja: "部首",
    description: "The building blocks that make kanji easier to read and remember.",
  },
  {
    href: "/learn/particles/",
    mark: "は",
    title: "Particles",
    ja: "助詞",
    description: "は, が, を, に and the other small words that hold sentences together.",
  },
  {
    href: "/stories/",
    mark: "物",
    title: "Stories",
    ja: "短い物語",
    description: "Short graded readings with furigana and translations.",
  },
] as const;

export default function LearnPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <header className="flex flex-col gap-3">
        <p className="text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
          Guided paths · 学習
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Learn Japanese
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Start from the scripts, pick up the patterns, and then read real
          sentences. Each path is free, needs no account, and opens in your
          browser.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {paths.map((path) => (
          <li key={path.href}>
            <Link
              href={path.href}
              className="flex h-full flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
            >
              <span
                lang="ja"
                className="grid size-12 place-items-center rounded-xl bg-emerald-50 text-2xl font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
              >
                {path.mark}
              </span>
              <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                {path.title}
                <span className="ml-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {path.ja}
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {path.description}
              </p>
              <span className="mt-auto pt-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                Start →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
