import type { Metadata } from "next";
import { ProgressDashboard } from "@/components/ProgressDashboard";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Your progress — TokyoLearn",
  description:
    "See your spaced-repetition due cards, study streak, mastery and exam best scores. Export or import your progress without an account.",
  alternates: { canonical: absoluteUrl("/progress/") },
};

export default function ProgressPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <header className="flex flex-col gap-3">
        <p className="text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
          Your study · 学習記録
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Progress stays with you
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          A quick look at what is due, what you have mastered, and how consistent
          you have been. Everything here lives in this browser only.
        </p>
      </header>

      <ProgressDashboard />
    </main>
  );
}
