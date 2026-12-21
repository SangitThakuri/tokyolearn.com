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

const meta = getBlogPost("how-to-pass-jlpt-n5")!;
const counts = levelCounts("N5");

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
    question: "How many kanji do I need for JLPT N5?",
    answer: `The official N5 list is around 80 characters. The TokyoLearn N5 dataset contains ${counts.kanji} kanji, each with readings, meanings and example words.`,
  },
  {
    question: "How long does it take to pass JLPT N5?",
    answer:
      "Most beginners need 3–6 months at 30–60 minutes a day. The 12-week plan above is a realistic starting point if you already know hiragana and katakana.",
  },
  {
    question: "Is TokyoLearn free?",
    answer:
      "Yes. Every kanji list, flashcard deck, quiz, exam and tool is free, and no account or payment is required. Progress is saved in your browser.",
  },
  {
    question: "What should I study after N5?",
    answer:
      "Move to N4 vocabulary and grammar while continuing to review N5 kanji with spaced repetition. Read the N4 study guide next.",
  },
];

export default function HowToPassN5Page() {
  return (
    <BlogPost meta={meta} faq={faq}>
      <PostP>
        JLPT N5 is the first step: it tests basic kanji, everyday vocabulary,
        simple grammar, short reading passages and slow, clear listening. You do
        not need fluent Japanese — you need a reliable foundation and familiarity
        with the exam format. This guide shows exactly what to study and how to
        practise it for free.
      </PostP>

      <PostH2>What JLPT N5 actually tests</PostH2>
      <PostP>
        The exam has three sections: Language Knowledge (vocabulary and grammar),
        Reading, and Listening. Questions are multiple choice. There is no
        speaking or writing section at any JLPT level.
      </PostP>
      <PostList>
        <li>
          <strong>Vocabulary:</strong> everyday nouns, verbs, adjectives and
          basic kanji readings. Our N5 list has {counts.vocab.toLocaleString()} words.
        </li>
        <li>
          <strong>Kanji:</strong> {counts.kanji} characters such as 日, 人, 学 and 時,
          with both on&apos;yomi and kun&apos;yomi readings.
        </li>
        <li>
          <strong>Grammar:</strong> です/ます, particles は が を に で, ない forms,
          and the て form.
        </li>
        <li>
          <strong>Reading:</strong> very short passages about daily life —
          school, family, shops and timetables.
        </li>
        <li>
          <strong>Listening:</strong> short dialogues at natural but careful
          speed, with printed questions.
        </li>
      </PostList>

      <PostH2>A 12-week study plan</PostH2>
      <PostList>
        <li>
          <strong>Weeks 1–2 — scripts.</strong> Finish hiragana and katakana. Use
          the <Link href="/learn/hiragana/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">hiragana chart</Link>{" "}
          and <Link href="/learn/katakana/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">katakana chart</Link>{" "}
          with audio, then the kana quiz.
        </li>
        <li>
          <strong>Weeks 3–6 — kanji and words.</strong> Learn 5–7 kanji a week
          from the <Link href="/jlpt/n5/kanji/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N5 kanji list</Link>{" "}
          and review with <Link href="/practice/flashcards?level=n5" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">flashcards</Link>.
        </li>
        <li>
          <strong>Weeks 7–9 — grammar.</strong> Work through the{" "}
          <Link href="/jlpt/n5/grammar/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N5 grammar points</Link>,{" "}
          then read the <Link href="/stories/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N5 stories</Link> with furigana.
        </li>
        <li>
          <strong>Weeks 10–12 — exam practice.</strong> Take one timed{" "}
          <Link href="/exams/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">past-style paper</Link>{" "}
          a week, review every miss, and retake only the questions you got wrong.
        </li>
      </PostList>

      <PostCallout title="A daily 30-minute routine">
        5 minutes kana quiz · 10 minutes flashcards · 10 minutes one grammar
        point and its examples · 5 minutes one short reading passage. Consistency
        beats long weekend sessions.
      </PostCallout>

      <PostH2>How to use TokyoLearn for N5</PostH2>
      <PostList>
        <li>
          Browse the <Link href="/jlpt/n5/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N5 hub</Link>{" "}
          to search the full kanji and vocabulary lists.
        </li>
        <li>
          Open any character for readings, stroke counts, radicals and example
          words, then hear it with the pronunciation button.
        </li>
        <li>
          Paste Japanese text into the{" "}
          <Link href="/tools/furigana-generator/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">furigana generator</Link>{" "}
          when a reading is unclear.
        </li>
        <li>
          Take a <Link href="/practice/quiz?level=n5" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">quick quiz</Link>{" "}
          for instant feedback, then switch to exam mode for a timed run.
        </li>
      </PostList>

      <PostH2>Common mistakes</PostH2>
      <PostList>
        <li>Learning kanji without readings — always learn on&apos;yomi and kun&apos;yomi together.</li>
        <li>Ignoring は vs が; they are the most-tested particles at N5.</li>
        <li>Only doing multiple choice. Active recall with flashcards is what makes answers stick.</li>
        <li>Skipping listening practice until the week before the exam.</li>
      </PostList>

      <PostP>
        Ready to begin? Start with the{" "}
        <Link href="/jlpt/n5/kanji/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">N5 kanji list</Link>{" "}
        or jump straight into a{" "}
        <Link href="/exams/n5-set-01/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">practice paper</Link>.
      </PostP>
    </BlogPost>
  );
}
