import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PronounceButton } from "@/components/PronounceButton";
import { RubifiedWord } from "@/components/RubifiedWord";
import { SentenceBuilder } from "@/components/SentenceBuilder";
import { grammarByLevel, grammarForLevel } from "@/data/grammar-catalog";
import { splitSentence } from "@/lib/sentence-parts";
import {
  LEVELS,
  LEVEL_META,
  absoluteUrl,
  levelFromSlug,
  levelHref,
} from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEVELS.flatMap((level) =>
    grammarByLevel[level].map((point) => ({
      level: level.toLowerCase(),
      id: point.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string; id: string }>;
}): Promise<Metadata> {
  const { level: slug, id } = await params;
  const level = levelFromSlug(slug);
  const point = level ? grammarForLevel(level).find((item) => item.id === id) : undefined;
  if (!level || !point) return {};

  const title = `${point.title.ja} — JLPT ${level} Grammar`;
  const description = `${point.title.en}: ${point.function.en}. ${point.explanation.en} Examples with furigana and audio.`;
  const url = absoluteUrl(`${levelHref(level)}/grammar/${id}/`);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

export default async function GrammarPointPage({
  params,
}: {
  params: Promise<{ level: string; id: string }>;
}) {
  const { level: slug, id } = await params;
  const level = levelFromSlug(slug);
  const point = level ? grammarForLevel(level).find((item) => item.id === id) : undefined;
  if (!level || !point) notFound();

  const meta = LEVEL_META[level];
  const siblings = grammarForLevel(level);
  const position = siblings.findIndex((item) => item.id === point.id);
  const previous = siblings[position - 1];
  const next = siblings[position + 1];

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href={levelHref(level)} className="hover:text-emerald-700 dark:hover:text-emerald-400">JLPT {level}</Link>
        <span aria-hidden="true">/</span>
        <Link href={`${levelHref(level)}/grammar/`} className="hover:text-emerald-700 dark:hover:text-emerald-400">Grammar</Link>
        <span aria-hidden="true">/</span>
        <span lang="ja" className="font-semibold text-slate-900 dark:text-white">{point.title.ja}</span>
      </nav>

      <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-black tracking-widest ${meta.softAccent} ${meta.accent}`}>
            JLPT {level}
          </span>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Point {position + 1} of {siblings.length}
          </span>
        </div>
        <h1 className="text-4xl font-black text-slate-950 dark:text-white">
          <span lang="ja">{point.title.ja}</span>
          <span className="mt-2 block text-xl font-semibold text-slate-600 dark:text-slate-400">
            {point.title.en}
          </span>
        </h1>
        <code className="self-start rounded-lg bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
          {point.pattern}
        </code>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">Function / 働き</h2>
        <p className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 font-bold text-slate-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-white">
          <span lang="ja">{point.function.ja}</span> · {point.function.en}
        </p>
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{point.explanation.en}</p>
        <p lang="ja" className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {point.explanation.ja}
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Examples / 例文
        </h2>
        {point.examples.map((example, index) => (
          <article
            key={`${point.id}-example-${index}`}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <RubifiedWord
                word={example.ja}
                reading={example.reading}
                className="text-xl font-bold leading-9 text-slate-950 dark:text-white"
              />
              <PronounceButton text={example.ja} compact label="Listen" />
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">{example.en}</p>
            {index === 0 ? (
              <SentenceBuilder
                sentence={example.ja}
                parts={splitSentence(example.ja)}
              />
            ) : null}
          </article>
        ))}
      </section>

      <nav
        aria-label="Grammar point navigation"
        className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 dark:border-slate-800"
      >
        {previous ? (
          <Link href={`${levelHref(level)}/grammar/${previous.id}/`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 dark:border-slate-700 dark:text-slate-200">
            ← <span lang="ja">{previous.title.ja}</span>
          </Link>
        ) : (
          <span />
        )}
        <Link href={`${levelHref(level)}/grammar/`} className="text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400">
          All {level} grammar
        </Link>
        {next ? (
          <Link href={`${levelHref(level)}/grammar/${next.id}/`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 dark:border-slate-700 dark:text-slate-200">
            <span lang="ja">{next.title.ja}</span> →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
