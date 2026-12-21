import type { Metadata } from "next";
import Link from "next/link";
import {
  BlogPost,
  PostCallout,
  PostH2,
  PostList,
  PostP,
} from "@/components/BlogPost";
import { getBlogPost } from "@/data/blog-catalog";
import { levelCounts } from "@/lib/data.server";

const meta = getBlogPost("how-to-pass-jlpt-n4")!;
const counts = levelCounts("N4");

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: `/blog/${meta.slug}/` },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `/blog/${meta.slug}/`,
    type: "article",
  },
};

const faq = [
  {
    question: "How many kanji are in JLPT N4?",
    answer: `The N4 list adds about 170 characters on top of N5. TokyoLearn has ${counts.kanji} N4 kanji with readings, meanings and examples.`,
  },
  {
    question: "How long should I study for JLPT N4?",
    answer:
      "Plan on 4–8 months after passing N5, roughly 250–400 hours total. The 16-week plan below assumes you already know N5 kanji and grammar.",
  },
  {
    question: "Do I need to keep reviewing N5?",
    answer:
      "Yes. N4 reading passages assume N5 vocabulary. Keep N5 in your flashcard rotation at least twice a week.",
  },
  {
    question: "Are TokyoLearn exam papers real past papers?",
    answer:
      "No. They are original past-style papers built from open JLPT datasets, with bilingual explanations. They are for practice, not official score prediction.",
  },
];

export default function HowToPassN4Page() {
  return (
    <BlogPost meta={meta} faq={faq}>
      <PostP>
        N4 is where Japanese stops feeling like isolated phrases and starts
        becoming a language. The biggest jump is grammar and reading length: you
        need to hold a short passage in your head while parsing ている, ながら
        and たり forms. Here is how to build that skill systematically.
      </PostP>

      <PostH2>N4 in numbers</PostH2>
      <PostList>
        <li>{counts.kanji} new kanji, on top of the N5 set.</li>
        <li>{counts.vocab.toLocaleString()} vocabulary words with readings and parts of speech.</li>
        <li>Six core grammar patterns in our{" "}
          <Link href="/jlpt/n4/grammar/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N4 grammar hub</Link>: ている, ながら, たり〜たり, そう, よう and ため.</li>
        <li>Reading passages of roughly 150–250 characters.</li>
      </PostList>

      <PostH2>A 16-week plan</PostH2>
      <PostList>
        <li>
          <strong>Weeks 1–4 — review N5, start N4 kanji.</strong> Do a quick N5
          quiz to find gaps, then add 8–10 kanji a week from the{" "}
          <Link href="/jlpt/n4/kanji/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N4 kanji list</Link>.
        </li>
        <li>
          <strong>Weeks 5–10 — grammar and vocabulary.</strong> Study one grammar
          point a week and its example sentences. Build a 20-word daily vocab
          habit from the N4 hub.
        </li>
        <li>
          <strong>Weeks 11–14 — reading.</strong> Read one graded passage a day
          with the <Link href="/tools/furigana-generator/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">furigana tool</Link>{" "}
          only when stuck, then re-read without it.
        </li>
        <li>
          <strong>Weeks 15–16 — exam simulation.</strong> Take two timed{" "}
          <Link href="/exams/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">past-style papers</Link>{" "}
          and review every wrong answer with the bilingual explanations.
        </li>
      </PostList>

      <PostCallout title="The N4 trap">
        Learners often memorise そう (looks like) and よう (seems) as the same
        thing. They are not: そう reports what you can see, よう reports an
        inference. Our grammar cards show both with examples.
      </PostCallout>

      <PostH2>Practice with the right tools</PostH2>
      <PostList>
        <li>
          <Link href="/practice/flashcards?level=n4" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">Flashcards</Link>{" "}
          for active recall, with mastery saved in your browser.
        </li>
        <li>
          <Link href="/practice/quiz?level=n4" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">Quick quizzes</Link>{" "}
          for instant feedback and missed-item review.
        </li>
        <li>
          Ten <Link href="/exams/n4-set-01/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N4 practice sets</Link>{" "}
          with timed and practice modes.
        </li>
        <li>
          <Link href="/tools/kanji-highlighter/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">Kanji highlighter</Link>{" "}
          to see which characters in a passage are N5 vs N4.
        </li>
      </PostList>

      <PostP>
        When N4 feels comfortable, move on to the{" "}
        <Link href="/blog/how-to-pass-jlpt-n3" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">JLPT N3 guide</Link>.
      </PostP>
    </BlogPost>
  );
}
