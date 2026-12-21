import type { JlptLevel } from "@/types/japanese";

export interface BlogPostMeta {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly date: string;
  readonly dateLabel: string;
  readonly category: string;
  readonly tags: readonly string[];
  readonly level?: JlptLevel;
}

/** Static registry for the blog index, individual routes and the sitemap. */
export const BLOG_POSTS: readonly BlogPostMeta[] = [
  {
    slug: "how-to-pass-jlpt-n5",
    title: "How to Pass JLPT N5: Complete Study Guide for Beginners",
    description:
      "Everything you need to pass JLPT N5: the 84 kanji and 674 words in our dataset, exam structure, a 12-week plan, and free practice tools.",
    date: "2026-12-21",
    dateLabel: "December 21, 2026",
    category: "Study guide",
    tags: ["JLPT", "N5", "beginner"],
    level: "N5",
  },
  {
    slug: "how-to-pass-jlpt-n4",
    title: "How to Pass JLPT N4: Study Guide and Practice Plan",
    description:
      "A practical JLPT N4 plan covering 169 kanji, 630 words, grammar, reading and listening, with free drills and past-style papers.",
    date: "2026-12-20",
    dateLabel: "December 20, 2026",
    category: "Study guide",
    tags: ["JLPT", "N4", "intermediate"],
    level: "N4",
  },
  {
    slug: "how-to-pass-jlpt-n3",
    title: "How to Pass JLPT N3: The Intermediate Breakthrough",
    description:
      "What JLPT N3 really tests, how many kanji and words you need, and a week-by-week plan with vocabulary, grammar and reading practice.",
    date: "2026-12-19",
    dateLabel: "December 19, 2026",
    category: "Study guide",
    tags: ["JLPT", "N3", "intermediate"],
    level: "N3",
  },
] as const;

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
