"use client";

import { useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import { loadAllKanjiEntries, primaryReading } from "@/lib/study-data";

interface Token {
  char: string;
  reading?: string;
}

const SAMPLE = "私は毎朝七時に起きます。日本語を勉強しています。";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-emerald-900";

export function FuriganaGenerator() {
  const [text, setText] = useState("");
  const [lookup, setLookup] = useState<Map<string, string> | null>(null);
  const [tokens, setTokens] = useState<Token[] | null>(null);
  const [busy, setBusy] = useState(false);

  async function generate() {
    let map = lookup;
    if (!map) {
      setBusy(true);
      const entries = await loadAllKanjiEntries();
      map = new Map(
        entries.map((entry) => [entry.character, primaryReading(entry)]),
      );
      setLookup(map);
      setBusy(false);
    }
    setTokens(
      [...text].map((char) => {
        const reading = /[一-龯]/.test(char) ? map?.get(char) : undefined;
        return reading ? { char, reading } : { char };
      }),
    );
  }

  const rubyHtml = tokens
    ? tokens
        .map((token) =>
          token.reading
            ? `<ruby>${token.char}<rt>${token.reading}</rt></ruby>`
            : token.char,
        )
        .join("")
    : "";
  const plainWithReadings = tokens
    ? tokens
        .map((token) => (token.reading ? `${token.char}（${token.reading}）` : token.char))
        .join("")
    : "";

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <label htmlFor="furigana-input" className="text-sm font-bold text-slate-700 dark:text-slate-300">
          Japanese text
        </label>
        <textarea
          id="furigana-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={5}
          placeholder={SAMPLE}
          className={`${inputClass} resize-y`}
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={generate}
            disabled={!text.trim() || busy}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {busy ? "Loading dictionary…" : "Add furigana →"}
          </button>
          <button
            type="button"
            onClick={() => setText(SAMPLE)}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-300"
          >
            Use example
          </button>
        </div>
      </section>

      {tokens ? (
        <section
          aria-live="polite"
          className="flex flex-col gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
              Result / 結果
            </h2>
            <div className="flex flex-wrap gap-2">
              <CopyButton value={rubyHtml} label="Copy HTML" />
              <CopyButton value={plainWithReadings} label="Copy with readings" />
            </div>
          </div>
          <p lang="ja" className="text-xl leading-10 font-bold text-slate-950 dark:text-white">
            {tokens.map((token, index) =>
              token.reading ? (
                <ruby key={index}>
                  {token.char}
                  <rt>{token.reading}</rt>
                </ruby>
              ) : (
                <span key={index}>{token.char}</span>
              ),
            )}
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Readings come from the N5–N1 kanji dictionary and use each
            character&apos;s primary reading. Compound-specific readings may
            differ from the dictionary default.
          </p>
        </section>
      ) : null}
    </div>
  );
}
