import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RubifiedWord } from "@/components/RubifiedWord";
import { grammarForLevel } from "@/data/grammar-catalog";
import {
  LEVELS,
  LEVEL_META,
  absoluteUrl,
  levelFromSlug,
  levelHref,
} from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEVELS.map((level) => ({ level: level.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level: slug } = await params;
  const level = levelFromSlug(slug);
  if (!level) return {};

  const points = grammarForLevel(level);
  const title = `JLPT ${level} Grammar — ${points.length} points with examples`;
  const description = `Study ${points.length} core JLPT ${level} grammar points with Japanese and English explanations and example sentences.`;
  const url = absoluteUrl(`${levelHref(level)}/grammar/`);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

export default async function GrammarPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level: slug } = await params;
  const level = levelFromSlug(slug);
  if (!level) notFound();

  const points = grammarForLevel(level);
  const meta = LEVEL_META[level];

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href={levelHref(level)} className="hover:text-emerald-700 dark:hover:text-emerald-400">
          JLPT {level}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900 dark:text-white">Grammar</span>
      </nav>

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-black tracking-widest ${meta.softAccent} ${meta.accent}`}>
            JLPT {level}
          </span>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            {meta.label} · {points.length} points
          </span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          JLPT {level} grammar
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Core patterns for {meta.label.toLowerCase()} learners, with when to use
          them and examples you can read aloud. Practise the same points in the{" "}
          <Link href="/exams/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
            exam bank
          </Link>
          .
        </p>
      </header>

      <ol className="flex flex-col gap-5">
        {points.map((point, index) => (
          <li
            key={point.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-black tracking-widest text-emerald-700 uppercase dark:text-emerald-400">
                  Point {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
                  <span lang="ja">{point.title.ja}</span>
                  <span className="ml-2 text-base font-semibold text-slate-500 dark:text-slate-400">
                    {point.title.en}
                  </span>
                </h2>
              </div>
              <code className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                {point.pattern}
              </code>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
              <p className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                Function / 働き
              </p>
              <p className="mt-1 font-bold text-slate-900 dark:text-white">
                <span lang="ja">{point.function.ja}</span> · {point.function.en}
              </p>
            </div>

            <p className="leading-relaxed text-slate-700 dark:text-slate-300">
              {point.explanation.en}
            </p>
            <p lang="ja" className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {point.explanation.ja}
            </p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {point.examples.map((example, exampleIndex) => (
                <li
                  key={`${point.id}-example-${exampleIndex}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950/50"
                >
                  <RubifiedWord
                    word={example.ja}
                    reading={example.reading}
                    className="text-base font-bold leading-8 text-slate-950 dark:text-white"
                  />
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    {example.en}
                  </p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <nav
        aria-label="Back to level"
        className="border-t border-slate-200 pt-6 dark:border-slate-800"
      >
        <Link href={levelHref(level)} className="text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400">
          ← Back to JLPT {level}
        </Link>
      </nav>
    </main>
  );
}
