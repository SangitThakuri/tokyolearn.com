import type { Metadata } from "next";
import Link from "next/link";
import { RubifiedWord } from "@/components/RubifiedWord";
import { levelHref } from "@/lib/site";
import type { JlptLevel } from "@/types/japanese";

export const metadata: Metadata = {
  title: "Short Japanese stories with furigana",
  description:
    "Short graded Japanese stories with furigana and English translations for N5, N4 and N3 learners.",
  alternates: { canonical: "/stories/" },
};

const stories: readonly {
  id: string;
  level: JlptLevel;
  title: { ja: string; en: string };
  sentences: readonly { ja: string; reading: string; en: string }[];
}[] = [
  {
    id: "morning",
    level: "N5",
    title: { ja: "朝の時間", en: "Morning time" },
    sentences: [
      { ja: "私は毎朝七時に起きます。", reading: "わたしはまいあさしちじにおきます。", en: "I get up at seven every morning." },
      { ja: "それから、コーヒーを飲んで、学校へ行きます。", reading: "それから、コーヒーをのんで、がっこうへいきます。", en: "Then I drink coffee and go to school." },
      { ja: "学校で友だちと話します。", reading: "がっこうでともだちとはなします。", en: "I talk with my friends at school." },
      { ja: "今日はいい天気です。", reading: "きょうはいいてんきです。", en: "Today the weather is nice." },
    ],
  },
  {
    id: "shop",
    level: "N4",
    title: { ja: "駅の店", en: "The shop by the station" },
    sentences: [
      { ja: "駅の近くに小さな店があります。", reading: "えきのちかくにちいさなみせがあります。", en: "There is a small shop near the station." },
      { ja: "その店でパンと牛乳を買いました。", reading: "そのみせでパンとぎゅうにゅうをかいました。", en: "I bought bread and milk at that shop." },
      { ja: "店の人はとても親切でした。", reading: "みせのひとはとてもしんせつでした。", en: "The shopkeeper was very kind." },
      { ja: "それで、毎日そこへ行きたくなります。", reading: "それで、まいにちそこへいきたくなります。", en: "So now I want to go there every day." },
    ],
  },
  {
    id: "rainy-day",
    level: "N3",
    title: { ja: "雨の日", en: "A rainy day" },
    sentences: [
      { ja: "朝から雨が降っていました。", reading: "あさからあめがふっていました。", en: "It had been raining since morning." },
      { ja: "傘を持って出かけました。", reading: "かさをもってでかけました。", en: "I went out with an umbrella." },
      { ja: "しかし、風が強くて、傘が壊れました。", reading: "しかし、かぜがつよくて、かさがこわれました。", en: "However, the wind was strong and my umbrella broke." },
      { ja: "コンビニで新しい傘を買って、家に帰りました。", reading: "コンビニであたらしいかさをかって、いえにかえりました。", en: "I bought a new umbrella at the convenience store and went home." },
    ],
  },
] as const;

export default function StoriesPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-slate-600 dark:text-slate-400">
        <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/learn/" className="hover:text-emerald-700 dark:hover:text-emerald-400">Learn</Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900 dark:text-white">Stories</span>
      </nav>

      <header className="flex flex-col gap-3">
        <p className="text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
          短い物語 · Stories
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Read a little every day
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Short stories with furigana on every sentence. Read the Japanese
          first, then check the translation.
        </p>
      </header>

      <ol className="flex flex-col gap-6">
        {stories.map((story) => (
          <li
            key={story.id}
            className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
                <span lang="ja">{story.title.ja}</span>
                <span className="ml-3 text-base font-semibold text-slate-500 dark:text-slate-400">
                  {story.title.en}
                </span>
              </h2>
              <Link
                href={levelHref(story.level)}
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                JLPT {story.level}
              </Link>
            </div>

            <ol className="flex flex-col gap-4">
              {story.sentences.map((sentence, index) => (
                <li
                  key={`${story.id}-${index}`}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <RubifiedWord
                    word={sentence.ja}
                    reading={sentence.reading}
                    className="text-lg font-bold leading-9 text-slate-950 dark:text-white"
                  />
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {sentence.en}
                  </p>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </main>
  );
}
