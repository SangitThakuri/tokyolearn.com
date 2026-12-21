import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog-catalog";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "JLPT Study Guides & Japanese Learning Blog",
  description:
    "Free study guides for JLPT N5, N4 and N3 with exam breakdowns, week-by-week plans and links to free practice tools.",
  alternates: { canonical: absoluteUrl("/blog/") },
  openGraph: {
    title: "TokyoLearn Blog — JLPT Study Guides",
    description: "Practical JLPT study plans and Japanese learning guides.",
    url: absoluteUrl("/blog/"),
  },
};

export default function BlogPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <header className="flex flex-col gap-3">
        <p className="text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
          Blog · 学習ガイド
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Study guides that get you to the exam
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Practical plans for each JLPT level, written around free tools and
          datasets you can use today — no account, no paywall.
        </p>
      </header>

      <ul className="flex flex-col gap-4">
        {BLOG_POSTS.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}/`}
              className="flex h-full flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-emerald-700 px-3 py-1 text-white dark:bg-emerald-600">
                  {post.category}
                </span>
                {post.level ? (
                  <span className="rounded-full border border-slate-200 px-2.5 py-1 text-slate-600 dark:border-slate-700 dark:text-slate-400">
                    JLPT {post.level}
                  </span>
                ) : null}
                <time dateTime={post.date} className="text-slate-500 dark:text-slate-400">
                  {post.dateLabel}
                </time>
              </div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                {post.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {post.description}
              </p>
              <span className="mt-auto pt-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                Read guide →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
