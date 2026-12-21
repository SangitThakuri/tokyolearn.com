import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog-catalog";
import { grammarByLevel } from "@/data/grammar-catalog";
import { TOOLS } from "@/data/tools-catalog";
import { allKanji } from "@/lib/data.server";
import { allExamPapers } from "@/lib/exams.server";
import {
  LEVELS,
  absoluteUrl,
  examUrlPath,
  kanjiUrlPath,
  levelHref,
} from "@/lib/site";

export const dynamic = "force-static";

/** Statically generated at build time alongside the exported HTML pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...(
      [
        ["/learn/", 0.7],
        ["/learn/hiragana/", 0.6],
        ["/learn/katakana/", 0.6],
        ["/learn/radicals/", 0.6],
        ["/learn/particles/", 0.6],
        ["/stories/", 0.6],
        ["/progress/", 0.6],
        ["/about/", 0.5],
        ["/open-source/", 0.5],
        ["/privacy/", 0.3],
        ["/terms/", 0.3],
      ] as const
    ).map(([path, priority]) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "yearly" as const,
      priority,
    })),
    ...LEVELS.map((level) => ({
      url: absoluteUrl(`${levelHref(level)}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...LEVELS.map((level) => ({
      url: absoluteUrl(`${levelHref(level)}/grammar/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...LEVELS.map((level) => ({
      url: absoluteUrl(`${levelHref(level)}/kanji/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...LEVELS.flatMap((level) =>
      grammarByLevel[level].map((point) => ({
        url: absoluteUrl(`${levelHref(level)}/grammar/${point.id}/`),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ),
    {
      url: absoluteUrl("/practice/flashcards/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/practice/quiz/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/tools/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...TOOLS.map((tool) => ({
      url: absoluteUrl(tool.path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: absoluteUrl("/blog/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...BLOG_POSTS.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}/`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: absoluteUrl("/exams/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...allExamPapers.map((paper) => ({
      url: absoluteUrl(examUrlPath(paper.id)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...allKanji.map((kanji) => ({
      url: absoluteUrl(kanjiUrlPath(kanji.character)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
