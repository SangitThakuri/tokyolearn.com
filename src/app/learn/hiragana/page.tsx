import type { Metadata } from "next";
import Link from "next/link";
import { KanaChart } from "@/components/tools/KanaChart";

export const metadata: Metadata = {
  title: "Learn Hiragana — interactive chart",
  description:
    "Learn hiragana with an interactive gojūon chart, dakuten, yōon and Japanese audio. Free, no account needed.",
  alternates: { canonical: "/learn/hiragana/" },
};

export default function HiraganaPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-slate-600 dark:text-slate-400">
        <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/learn/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Learn</Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900 dark:text-white">Hiragana</span>
      </nav>

      <header className="flex flex-col gap-3">
        <p className="text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
          あ · ひらがな
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Learn hiragana
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Hiragana is the first script to learn: it writes Japanese grammar,
          endings and many everyday words. Tap any cell to hear it pronounced,
          then try converting kana with the{" "}
          <Link href="/tools/kana-converter/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
            kana converter
          </Link>
          .
        </p>
      </header>

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">How to study</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 leading-relaxed text-slate-700 dark:text-slate-300">
          <li>Learn one row at a time — あ行 first, then か行, and so on.</li>
          <li>Say each character out loud when you tap it.</li>
          <li>Add dakuten and yōon once the basic chart feels familiar.</li>
          <li>Read short <Link href="/stories/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">stories</Link> to see them in context.</li>
        </ol>
      </section>

      <KanaChart initialScript="hiragana" />
    </main>
  );
}
