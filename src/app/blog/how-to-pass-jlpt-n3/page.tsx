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

const meta = getBlogPost("how-to-pass-jlpt-n3")!;
const counts = levelCounts("N3");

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
    question: "How many kanji are in JLPT N3?",
    answer: `N3 adds roughly 370 characters. TokyoLearn has ${counts.kanji} N3 kanji, bringing the cumulative total to over 1,600 when combined with N5 and N4.`,
  },
  {
    question: "Why is N3 considered the hardest jump?",
    answer:
      "N3 introduces natural-speed listening, longer reading passages and grammar that depends on context, such as けれど, のに and hearsay そうだ. It is the first level where immersion-style practice matters more than memorising lists.",
  },
  {
    question: "How long does N3 take?",
    answer:
      "Typically 6–12 months after N4, or around 400–600 study hours. A 20-week plan is realistic if you are already comfortable with N4.",
  },
  {
    question: "Should I use an SRS app?",
    answer:
      "Spaced repetition helps a lot for the ~1,600 cumulative kanji. TokyoLearn flashcards save ratings locally and prioritise missed cards, which covers the basics without setup.",
  },
];

export default function HowToPassN3Page() {
  return (
    <BlogPost meta={meta} faq={faq}>
      <PostP>
        N3 is the level where textbook Japanese becomes real Japanese. Sentences
        get longer, listening gets faster, and grammar questions start testing
        nuance rather than form. Passing it is less about memorising more lists
        and more about reading and listening a lot — with a system for review.
      </PostP>

      <PostH2>What changes at N3</PostH2>
      <PostList>
        <li>{counts.kanji} new kanji and {counts.vocab.toLocaleString()} new words in our dataset.</li>
        <li>
          Grammar such as けれど (although), ので (because), ば (conditional),
          のに (even though) and hearsay そうだ — see the{" "}
          <Link href="/jlpt/n3/grammar/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N3 grammar hub</Link>.
        </li>
        <li>Reading passages of 400–600 characters with implied meaning.</li>
        <li>Listening dialogues at close to natural speed with no transcript.</li>
      </PostList>

      <PostH2>A 20-week plan</PostH2>
      <PostList>
        <li>
          <strong>Weeks 1–6 — breadth.</strong> Add 15–20 kanji and 30–40 words a
          week from the <Link href="/jlpt/n3/kanji/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N3 kanji list</Link>{" "}
          and N3 hub. Keep N5/N4 in daily flashcard review.
        </li>
        <li>
          <strong>Weeks 7–13 — grammar in context.</strong> Study one pattern a
          week, then write three original sentences and check them against the
          example sentences on the grammar page.
        </li>
        <li>
          <strong>Weeks 14–18 — reading and listening.</strong> Read one passage
          a day under time pressure. For listening, replay short clips and use
          shadowing: listen, pause, repeat aloud.
        </li>
        <li>
          <strong>Weeks 19–20 — mocks.</strong> Complete two timed{" "}
          <Link href="/exams/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">past-style papers</Link>{" "}
          and use the section accuracy breakdown to target the weakest area.
        </li>
      </PostList>

      <PostCallout title="Reading speed matters">
        Most N3 candidates run out of time in reading. Practise scanning for
        〜けれど, 〜のに and 〜そうだ first — they often signal the answer to the
        question about the writer&apos;s opinion.
      </PostCallout>

      <PostH2>Tools that help at this level</PostH2>
      <PostList>
        <li>
          <Link href="/tools/text-analyzer/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">Text analyzer</Link>{" "}
          to check the JLPT level mix of anything you read.
        </li>
        <li>
          <Link href="/tools/kanji-highlighter/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">Kanji highlighter</Link>{" "}
          for instant level colour-coding on news or blog text.
        </li>
        <li>
          <Link href="/practice/quiz?level=n3" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">Quizzes</Link>{" "}
          and <Link href="/exams/n3-set-01/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">ten practice sets</Link>{" "}
          with instant review.
        </li>
        <li>
          <Link href="/stories/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">Graded stories</Link>{" "}
          for daily reading without dictionary overload.
        </li>
      </PostList>

      <PostP>
        N3 is the gateway to advanced Japanese. Once you pass it, the{" "}
        <Link href="/blog/how-to-pass-jlpt-n4" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N4 guide</Link>{" "}
        is still worth revisiting for the grammar foundations that N2 assumes.
      </PostP>
    </BlogPost>
  );
}
