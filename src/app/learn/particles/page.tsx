import type { Metadata } from "next";
import Link from "next/link";
import { RubifiedWord } from "@/components/RubifiedWord";

export const metadata: Metadata = {
  title: "Japanese particles — quick reference",
  description:
    "A quick reference to the essential Japanese particles with meanings and example sentences.",
  alternates: { canonical: "/learn/particles/" },
};

const particles = [
  {
    mark: "は",
    role: "Topic — what the sentence is about",
    ja: "私は学生です。",
    reading: "わたしはがくせいです。",
    en: "I am a student.",
  },
  {
    mark: "が",
    role: "Subject or new information",
    ja: "誰が来ましたか。",
    reading: "だれがきましたか。",
    en: "Who came?",
  },
  {
    mark: "を",
    role: "Direct object of an action",
    ja: "水を飲みます。",
    reading: "みずをのみます。",
    en: "I drink water.",
  },
  {
    mark: "に",
    role: "Destination or point in time",
    ja: "学校に行きます。",
    reading: "がっこうにいきます。",
    en: "I go to school.",
  },
  {
    mark: "で",
    role: "Place where or means by which",
    ja: "電車で行きます。",
    reading: "でんしゃでいきます。",
    en: "I go by train.",
  },
  {
    mark: "の",
    role: "Possession or noun modifier",
    ja: "これは私の本です。",
    reading: "これはわたしのほんです。",
    en: "This is my book.",
  },
  {
    mark: "も",
    role: "Also / too",
    ja: "私も行きます。",
    reading: "わたしもいきます。",
    en: "I will go too.",
  },
  {
    mark: "と",
    role: "And / with (complete list)",
    ja: "パンと牛乳を買います。",
    reading: "パンとぎゅうにゅうをかいます。",
    en: "I buy bread and milk.",
  },
  {
    mark: "へ",
    role: "Direction towards",
    ja: "日本へ行きたいです。",
    reading: "にほんへいきたいです。",
    en: "I want to go to Japan.",
  },
  {
    mark: "から",
    role: "From / because",
    ja: "駅から歩きます。",
    reading: "えきからあるきます。",
    en: "I walk from the station.",
  },
  {
    mark: "まで",
    role: "Until / as far as",
    ja: "九時まで働きます。",
    reading: "くじまではたらきます。",
    en: "I work until nine.",
  },
  {
    mark: "より",
    role: "Than (comparisons)",
    ja: "今日は昨日より寒いです。",
    reading: "きょうはきのうよりさむいです。",
    en: "Today is colder than yesterday.",
  },
] as const;

export default function ParticlesPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-slate-600 dark:text-slate-400">
        <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/learn/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Learn</Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900 dark:text-white">Particles</span>
      </nav>

      <header className="flex flex-col gap-3">
        <p className="text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
          助詞 · Particles
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          The small words that do the work
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Particles come after a noun or phrase and tell you its role in the
          sentence. Learn these twelve and most Japanese sentences start to
          make sense.
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2">
        {particles.map((particle) => (
          <li
            key={particle.mark}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-3">
              <span
                lang="ja"
                className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-2xl font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
              >
                {particle.mark}
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {particle.role}
              </p>
            </div>
            <RubifiedWord
              word={particle.ja}
              reading={particle.reading}
              className="text-base font-bold leading-8 text-slate-950 dark:text-white"
            />
            <p className="text-sm text-slate-600 dark:text-slate-400">{particle.en}</p>
          </li>
        ))}
      </ul>

      <p className="text-sm text-slate-600 dark:text-slate-400">
        Want more? Study the{" "}
        <Link href="/jlpt/n5/grammar/" className="font-bold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
          N5 grammar points
        </Link>
        .
      </p>
    </main>
  );
}
