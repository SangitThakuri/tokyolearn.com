"use client";

import { useMemo, useState } from "react";
import { RubifiedWord } from "@/components/RubifiedWord";
import type { TopicReferenceDataset } from "@/types/reference";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-emerald-900";

/** Generic viewer for every topic dataset in /data/reference. */
export function ReferenceBrowser({
  dataset,
  initialGroup = "all",
}: {
  dataset: TopicReferenceDataset;
  initialGroup?: string;
}) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(initialGroup);

  const groups = useMemo(
    () =>
      [...new Set(dataset.items.map((item) => item.group).filter(Boolean))] as string[],
    [dataset],
  );

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return dataset.items.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!needle) return true;
      return [
        item.term.ja,
        item.term.en,
        item.reading ?? "",
        item.romaji ?? "",
        item.detail?.ja ?? "",
        item.detail?.en ?? "",
        ...(item.tags ?? []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [dataset, group, query]);

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <label htmlFor="reference-filter" className="text-sm font-bold text-slate-700 dark:text-slate-300">
          Filter {dataset.items.length} entries
        </label>
        <input
          id="reference-filter"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={`Search ${dataset.title.en.toLowerCase()}…`}
          className={inputClass}
        />
        {groups.length > 0 ? (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by group">
            {["all", ...groups].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={group === value}
                onClick={() => setGroup(value)}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  group === value
                    ? "border-emerald-700 bg-emerald-700 text-white dark:bg-emerald-600"
                    : "border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                {value === "all" ? "All" : value}
              </button>
            ))}
          </div>
        ) : null}
      </section>

      <p className="text-sm text-slate-600 dark:text-slate-400">
        Showing {items.length} of {dataset.items.length} entries
      </p>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-baseline justify-between gap-2">
              {item.reading ? (
                <RubifiedWord
                  word={item.term.ja}
                  reading={item.reading}
                  className="text-2xl font-black text-slate-950 dark:text-white"
                />
              ) : (
                <span lang="ja" className="text-2xl font-black text-slate-950 dark:text-white">
                  {item.term.ja}
                </span>
              )}
              {item.romaji ? (
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {item.romaji}
                </span>
              ) : null}
            </div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {item.term.en}
            </p>
            {item.group ? (
              <span className="self-start rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {item.group}
              </span>
            ) : null}
            {item.detail ? (
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.detail.en}
              </p>
            ) : null}
            {item.fields?.map((field) => (
              <p key={field.label.en} className="text-xs text-slate-500 dark:text-slate-500">
                {field.label.en}: <span lang="ja" className="font-bold">{field.value.ja}</span> · {field.value.en}
              </p>
            ))}
            {item.examples?.slice(0, 2).map((example, index) => (
              <p key={`${item.id}-example-${index}`} lang="ja" className="mt-auto pt-1 text-xs text-slate-500 dark:text-slate-500">
                {example.ja}
                {example.reading ? `（${example.reading}）` : ""}
              </p>
            ))}
          </li>
        ))}
      </ul>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
          No entries match your filter.
        </p>
      ) : null}
    </div>
  );
}
