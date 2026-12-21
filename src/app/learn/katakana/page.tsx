import type { Metadata } from "next";
import Link from "next/link";
import { KanaChart } from "@/components/tools/KanaChart";

export const metadata: Metadata = {
  title: "Learn Katakana — interactive chart",
  description:
    "Learn katakana with an interactive chart, dakuten, yōon and Japanese audio. Free, no account needed.",
  alternates: { canonical: "/learn/katakana/" },
};

export default function KatakanaPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-slate-600 dark:text-slate-400">
        <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/learn/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Learn</Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900 dark:text-white">Katakana</span>
      </nav>

      <header className="flex flex-col gap-3">
        <p className="text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
          ア · カタカナ
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Learn katakana
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Katakana writes loanwords, foreign names and emphasis. The sounds are
          the same as hiragana, so you are really learning a new set of shapes.
          Tap a cell to hear the pronunciation.
        </p>
      </header>

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">How to study</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 leading-relaxed text-slate-700 dark:text-slate-300">
          <li>Learn the basic chart in the same order as hiragana.</li>
          <li>Watch for lookalikes: ア/あ, イ/い and ロ/口.</li>
          <li>Practise with loanwords you already know in your language.</li>
          <li>Switch scripts instantly with the{" "}
            <Link href="/tools/kana-converter/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
              kana converter
            </Link>
            .</li>
        </ol>
      </section>

      <KanaChart initialScript="katakana" />
    </main>
  );
}
