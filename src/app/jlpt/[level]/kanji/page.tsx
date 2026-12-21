import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KanjiListTable } from "@/components/KanjiListTable";
import { kanjiByLevel, vocabByLevel } from "@/lib/data.server";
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

  const count = kanjiByLevel[level].length;
  const title = `JLPT ${level} Kanji List — All ${count} Characters`;
  const description = `The complete JLPT ${level} kanji list: ${count} characters with on'yomi, kun'yomi, meanings, stroke counts and example words. Searchable and free.`;
  const url = absoluteUrl(`${levelHref(level)}/kanji/`);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

export default async function KanjiListPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level: slug } = await params;
  const level = levelFromSlug(slug);
  if (!level) notFound();

  const entries = kanjiByLevel[level];
  const meta = LEVEL_META[level];
  const rows = entries.map((entry) => ({
    character: entry.character,
    strokes: entry.strokes,
    meanings: entry.meanings,
    onyomi: entry.onyomi,
    kunyomi: entry.kunyomi,
    examples: entry.examples,
  }));

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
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
        <span className="font-semibold text-slate-900 dark:text-white">Kanji list</span>
      </nav>

      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-black tracking-widest ${meta.softAccent} ${meta.accent}`}>
            JLPT {level}
          </span>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            {meta.label} · {entries.length} characters
          </span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          JLPT {level} kanji list
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Every {entries.length} kanji in the JLPT {level} dataset, with readings,
          meanings, stroke counts and example words. Open any character for its
          full entry, or drill the same list with flashcards and quizzes.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`${levelHref(level)}#vocab`}
            className="text-sm font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
          >
            {vocabByLevel[level].length.toLocaleString()} {level} words →
          </Link>
          <Link
            href={`${levelHref(level)}/grammar/`}
            className="text-sm font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
          >
            {level} grammar points →
          </Link>
        </div>
      </header>

      <KanjiListTable rows={rows} />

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
