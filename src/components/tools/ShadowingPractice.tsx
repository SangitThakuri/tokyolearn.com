"use client";

import { useState, useSyncExternalStore } from "react";
import { RubifiedWord } from "@/components/RubifiedWord";
import { subscribeNoop } from "@/lib/daily-streak";

const SENTENCES = [
  {
    ja: "私は毎朝七時に起きます。",
    reading: "わたしはまいあさしちじにおきます。",
    en: "I get up at seven every morning.",
  },
  {
    ja: "学校で友だちと話します。",
    reading: "がっこうでともだちとはなします。",
    en: "I talk with my friends at school.",
  },
  {
    ja: "駅の近くに小さな店があります。",
    reading: "えきのちかくにちいさなみせがあります。",
    en: "There is a small shop near the station.",
  },
  {
    ja: "雨が降っているので、家にいます。",
    reading: "あめがふっているので、いえにいます。",
    en: "I am staying home because it is raining.",
  },
  {
    ja: "日本語がどんどん上手になります。",
    reading: "にほんごがどんどんじょうずになります。",
    en: "My Japanese is improving steadily.",
  },
] as const;

interface RecognitionEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface RecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
}

type RecognitionCtor = new () => RecognitionLike;

function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const candidate = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return candidate.SpeechRecognition ?? candidate.webkitSpeechRecognition ?? null;
}

function getSupportSnapshot(): boolean {
  return getRecognitionCtor() !== null;
}

function normalise(text: string): string {
  return text.replace(/[\s、。！？・,."'!?]/g, "");
}

/** Longest-common-subsequence ratio — a rough, forgiving pronunciation score. */
function similarity(heard: string, target: string): number {
  const a = [...normalise(heard)];
  const b = [...normalise(target)];
  if (b.length === 0) return 0;
  const previous = new Array<number>(b.length + 1).fill(0);
  for (const char of a) {
    let diagonal = 0;
    for (let index = 0; index < b.length; index++) {
      const saved = previous[index + 1];
      previous[index + 1] = char === b[index]
        ? diagonal + 1
        : Math.max(previous[index + 1], previous[index]);
      diagonal = saved;
    }
  }
  return Math.round((previous[b.length] / b.length) * 100);
}

export function ShadowingPractice() {
  const supported = useSyncExternalStore(
    subscribeNoop,
    getSupportSnapshot,
    () => false,
  );
  const [active, setActive] = useState(0);
  const [heard, setHeard] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const sentence = SENTENCES[active];

  function listen() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(sentence.ja);
    utterance.lang = "ja-JP";
    utterance.rate = 0.75;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  function record() {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    const recognition = new Ctor();
    recognition.lang = "ja-JP";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      setHeard(transcript);
      setScore(similarity(transcript, sentence.ja));
      setListening(false);
    };
    recognition.onerror = () => {
      setMessage("Microphone access was blocked. Check your browser permissions.");
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    setHeard("");
    setScore(null);
    setMessage("");
    setListening(true);
    recognition.start();
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a sentence">
        {SENTENCES.map((item, index) => (
          <button
            key={item.ja}
            type="button"
            aria-pressed={index === active}
            onClick={() => {
              setActive(index);
              setHeard("");
              setScore(null);
              setMessage("");
            }}
            className={`rounded-full border px-3 py-1.5 text-sm font-bold ${
              index === active
                ? "border-emerald-700 bg-emerald-700 text-white dark:bg-emerald-600"
                : "border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-black tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
          Shadow this sentence / シャドーイング
        </p>
        <RubifiedWord
          word={sentence.ja}
          reading={sentence.reading}
          className="text-2xl font-bold leading-10 text-slate-950 dark:text-white"
        />
        <p className="text-sm text-slate-600 dark:text-slate-400">{sentence.en}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={listen} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white dark:bg-emerald-600">
            ▶ Listen slowly
          </button>
          <button
            type="button"
            onClick={record}
            disabled={!supported || listening}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-50 dark:border-slate-600 dark:text-slate-300"
          >
            {listening ? "Listening…" : "🎤 Speak & score"}
          </button>
        </div>
        {!supported ? (
          <p className="text-xs text-slate-500 dark:text-slate-500">
            Speech recognition is not available in this browser. Chrome or Edge
            support the Web Speech API; you can still listen to the sentence.
          </p>
        ) : null}
      </section>

      {score !== null ? (
        <section aria-live="polite" className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
          <p className="text-xs font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
            Result / 結果
          </p>
          <p className="text-4xl font-black text-slate-950 dark:text-white">
            {score}<span className="text-xl text-slate-500">%</span>
          </p>
          <p lang="ja" className="text-sm text-slate-700 dark:text-slate-300">
            Heard: {heard || "—"}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            The score compares the characters your browser heard with the target
            sentence. It is a rough guide, not a pronunciation exam.
          </p>
        </section>
      ) : null}

      {message ? (
        <p role="status" className="text-sm font-semibold text-rose-700 dark:text-rose-400">
          {message}
        </p>
      ) : null}
    </div>
  );
}
