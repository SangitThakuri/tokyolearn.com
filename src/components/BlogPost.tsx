import Link from "next/link";
import type { BlogPostMeta } from "@/data/blog-catalog";
import { absoluteUrl, levelHref } from "@/lib/site";

export interface FaqItem {
  question: string;
  answer: string;
}

function jsonLdScript(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function PostH2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-10 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
      {children}
    </h2>
  );
}

export function PostP({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-300">
      {children}
    </p>
  );
}

export function PostList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700 dark:text-slate-300">
      {children}
    </ul>
  );
}

export function PostCallout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
      <p className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
        {title}
      </p>
      <div className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
        {children}
      </div>
    </aside>
  );
}

export function BlogPost({
  meta,
  faq = [],
  children,
}: {
  meta: BlogPostMeta;
  faq?: readonly FaqItem[];
  children: React.ReactNode;
}) {
  const url = absoluteUrl(`/blog/${meta.slug}/`);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    author: { "@type": "Organization", name: "TokyoLearn" },
    publisher: { "@type": "Organization", name: "TokyoLearn" },
    mainEntityOfPage: url,
  };
  const faqJsonLd = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }
    : null;

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd) }}
        />
      ) : null}

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/blog/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Blog</Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900 dark:text-white">{meta.level ?? meta.category}</span>
      </nav>

      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-emerald-700 px-3 py-1 text-white dark:bg-emerald-600">
            {meta.category}
          </span>
          <time dateTime={meta.date} className="text-slate-500 dark:text-slate-400">
            {meta.dateLabel}
          </time>
          {meta.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200 px-2.5 py-1 text-slate-600 dark:border-slate-700 dark:text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          {meta.title}
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          {meta.description}
        </p>
      </header>

      <article className="flex flex-col text-base">{children}</article>

      {faq.length ? (
        <section aria-labelledby="post-faq-heading">
          <h2 id="post-faq-heading" className="text-2xl font-black text-slate-950 dark:text-white">
            Frequently asked questions
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {faq.map((item) => (
              <li
                key={item.question}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <details>
                  <summary className="cursor-pointer font-bold text-slate-950 dark:text-white">
                    {item.question}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.answer}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="flex flex-wrap gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
        {meta.level ? (
          <Link
            href={levelHref(meta.level)}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white dark:bg-emerald-600"
          >
            Study JLPT {meta.level} →
          </Link>
        ) : null}
        <Link
          href="/exams/"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 dark:border-slate-600 dark:text-slate-300"
        >
          Browse practice exams →
        </Link>
        <Link
          href="/blog/"
          className="text-sm font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
        >
          More guides
        </Link>
      </section>
    </main>
  );
}
