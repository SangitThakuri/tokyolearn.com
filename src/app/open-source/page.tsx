import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage, InfoSection } from "@/components/InfoPage";
import { levelCounts } from "@/lib/data.server";
import { LEVELS, levelSlug } from "@/lib/site";

export const metadata: Metadata = {
  title: "Open Data — Download JLPT Datasets",
  description:
    "Download the TokyoLearn kanji, vocabulary, exam and reference datasets as plain JSON from GitHub.",
  alternates: { canonical: "/open-source/" },
};

const REPO = "https://github.com/SangitThakuri/tokyolearn.com";
const RAW = "https://raw.githubusercontent.com/SangitThakuri/tokyolearn.com/main/data";

export default function OpenSourcePage() {
  return (
    <InfoPage
      eyebrow="Open data"
      title="The datasets are yours."
      lead="Every word list, kanji entry, exam paper and reference table behind TokyoLearn is a versioned JSON file on GitHub. Download them, remix them, or use them in your own study app."
    >
      <InfoSection title="Kanji and vocabulary">
        <p>
          One file per JLPT level, with a character, readings, meanings,
          radicals, stroke counts and example words for each kanji entry.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-black tracking-wider uppercase text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="py-2 pr-4">Level</th>
                <th className="py-2 pr-4 text-right">Kanji</th>
                <th className="py-2 pr-4 text-right">Words</th>
                <th className="py-2">JSON</th>
              </tr>
            </thead>
            <tbody>
              {LEVELS.map((level) => {
                const counts = levelCounts(level);
                const slug = levelSlug(level);
                return (
                  <tr
                    key={level}
                    className="border-b border-slate-100 last:border-0 dark:border-slate-800"
                  >
                    <td className="py-2 pr-4 font-bold">{level}</td>
                    <td className="py-2 pr-4 text-right tabular-nums">{counts.kanji.toLocaleString()}</td>
                    <td className="py-2 pr-4 text-right tabular-nums">{counts.vocab.toLocaleString()}</td>
                    <td className="py-2">
                      <a href={`${RAW}/kanji-${slug}.json`}>kanji</a>
                      <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
                      <a href={`${RAW}/vocab-${slug}.json`}>vocab</a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </InfoSection>

      <InfoSection title="Exams and reference tables">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <a href={`${REPO}/tree/main/data/exams`}>Exam papers</a> — bilingual
            past-style papers in <code>data/exams/</code>. The paper&apos;s{" "}
            <code>id</code> matches its filename.
          </li>
          <li>
            <a href={`${REPO}/tree/main/data/reference`}>Reference datasets</a>{" "}
            — colours, counters, family terms, time and directions, weather,
            food and drink, professions, body parts and the JLPT overview.
          </li>
          <li>
            <a href={`${REPO}/tree/main/data`}>All data files</a> in one folder.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="Publishing a new paper">
        <p>
          No route code is needed. Add one valid JSON file to{" "}
          <code>data/exams/</code> and push: the build scans the folder, rewrites
          the generated manifest, and creates a static page plus a sitemap entry
          for the new paper automatically.
        </p>
      </InfoSection>

      <InfoSection title="Licence and provenance">
        <p>
          Dataset provenance and licence information live in the repository
          alongside the files — see{" "}
          <a href={`${REPO}/blob/main/data/README.md`}>data/README.md</a> and the{" "}
          <Link href="/terms/">terms page</Link>. If you reuse the data, please
          keep the source attribution intact.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
