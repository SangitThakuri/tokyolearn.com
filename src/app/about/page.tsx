import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage, InfoSection } from "@/components/InfoPage";
import { levelCounts } from "@/lib/data.server";
import { LEVELS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About TokyoLearn",
  description:
    "Why TokyoLearn exists, what is included, and how this free, login-free JLPT study site works.",
  alternates: { canonical: "/about/" },
};

const totals = LEVELS.reduce(
  (sum, level) => {
    const counts = levelCounts(level);
    return { kanji: sum.kanji + counts.kanji, vocab: sum.vocab + counts.vocab };
  },
  { kanji: 0, vocab: 0 },
);

export default function AboutPage() {
  return (
    <InfoPage
      eyebrow="About the project"
      title="Japanese study that stays out of your way."
      lead="TokyoLearn is a free, login-free place to study JLPT kanji and vocabulary, drill what you have learned, and take past-style exams — without ads, accounts, or a server watching over your shoulder."
    >
      <InfoSection title="Why we built it">
        <p>
          Learning Japanese means seeing the same characters hundreds of times.
          Most study tools either ask you to sign up, gate the good features,
          or bury you in settings. TokyoLearn takes the opposite approach: open
          a page and start studying, and come back later to find your progress
          exactly where you left it.
        </p>
        <p>
          Everything is free, everything works offline-friendly, and your
          progress never leaves your browser.
        </p>
      </InfoSection>

      <InfoSection title="What is included">
        <p>
          {totals.kanji.toLocaleString()} kanji and {totals.vocab.toLocaleString()}{" "}
          vocabulary words across JLPT N5 to N1, with one detail page per kanji.
          On top of the datasets:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <Link href="/exams/">Past-style exams</Link> with timed 本番モード
            runs, instant 練習モード feedback, section scores, and answer review.
          </li>
          <li>
            <Link href="/practice/flashcards/">Flashcards</Link> and{" "}
            <Link href="/practice/quiz/">quizzes</Link> built from the same
            level lists, with mastery saved locally.
          </li>
          <li>
            <Link href="/tools/">Browser tools</Link> for text analysis, kana
            conversion, kanji lookup, the JLPT score checker, and more.
          </li>
          <li>
            <Link href="/open-source/">Open datasets</Link> you can download or
            reuse.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="How it works">
        <p>
          TokyoLearn is a fully static site. The pages are generated at build
          time and deployed as plain HTML to Cloudflare Pages. There is no
          database and no application server: the word lists are versioned JSON
          files, and your ratings, quiz bests, and exam scores are stored in
          this browser&apos;s <code>localStorage</code>.
        </p>
        <p>
          That means the site loads fast, keeps working without an account, and
          gives you full control over your own data. See the{" "}
          <Link href="/privacy/">privacy page</Link> for the details.
        </p>
      </InfoSection>

      <InfoSection title="Get in touch">
        <p>
          Found a mistake in the data or an idea for a feature? The project is
          on{" "}
          <a href="https://github.com/SangitThakuri/tokyolearn.com">
            GitHub
          </a>
          . Issues and pull requests are welcome.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
