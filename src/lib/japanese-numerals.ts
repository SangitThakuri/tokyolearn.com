/** Pure helpers for Japanese numbers and dates — no runtime APIs, no data files. */

const KANJI_DIGITS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
const KANA_DIGITS = [
  "",
  "いち",
  "に",
  "さん",
  "よん",
  "ご",
  "ろく",
  "なな",
  "はち",
  "きゅう",
];
const HUNDRED_KANA = [
  "",
  "ひゃく",
  "にひゃく",
  "さんぴゃく",
  "よんひゃく",
  "ごひゃく",
  "ろっぴゃく",
  "ななひゃく",
  "はっぴゃく",
  "きゅうひゃく",
];
const THOUSAND_KANA = [
  "",
  "せん",
  "にせん",
  "さんぜん",
  "よんせん",
  "ごせん",
  "ろくせん",
  "ななせん",
  "はっせん",
  "きゅうせん",
];

const GROUP_UNITS = ["", "万", "億", "兆"];
const GROUP_KANA = ["", "まん", "おく", "ちょう"];

function underThousand(value: number): { kanji: string; kana: string } {
  const thousands = Math.floor(value / 1000);
  const hundreds = Math.floor((value % 1000) / 100);
  const tens = Math.floor((value % 100) / 10);
  const ones = value % 10;

  let kanji = "";
  if (thousands) kanji += `${thousands > 1 ? KANJI_DIGITS[thousands] : ""}千`;
  if (hundreds) kanji += `${hundreds > 1 ? KANJI_DIGITS[hundreds] : ""}百`;
  if (tens) kanji += `${tens > 1 ? KANJI_DIGITS[tens] : ""}十`;
  if (ones) kanji += KANJI_DIGITS[ones];

  let kana = "";
  if (thousands) kana += THOUSAND_KANA[thousands];
  if (hundreds) kana += HUNDRED_KANA[hundreds];
  if (tens) kana += tens === 1 ? "じゅう" : `${KANA_DIGITS[tens]}じゅう`;
  if (ones) kana += KANA_DIGITS[ones];

  return { kanji, kana };
}

/** Converts a non-negative integer up to 999,999,999,999. */
export function numberToJapanese(value: number): { kanji: string; kana: string } {
  if (!Number.isInteger(value) || value < 0 || value > 999_999_999_999) {
    return { kanji: "", kana: "" };
  }
  if (value === 0) return { kanji: "零", kana: "ぜろ" };

  const groups: number[] = [];
  let remaining = value;
  while (remaining > 0) {
    groups.push(remaining % 10_000);
    remaining = Math.floor(remaining / 10_000);
  }

  let kanji = "";
  let kana = "";
  for (let index = groups.length - 1; index >= 0; index--) {
    const group = groups[index];
    if (!group) continue;
    const parts = underThousand(group);
    // 一 is dropped before 万 / 億 / 兆.
    kanji +=
      index > 0 && group === 1
        ? GROUP_UNITS[index]
        : `${parts.kanji}${GROUP_UNITS[index]}`;
    kana +=
      index > 0 && group === 1
        ? GROUP_KANA[index]
        : `${parts.kana}${GROUP_KANA[index]}`;
  }

  return { kanji, kana };
}

const ERA_STARTS: readonly {
  name: string;
  kana: string;
  year: number;
  month: number;
  day: number;
}[] = [
  { name: "令和", kana: "れいわ", year: 2019, month: 5, day: 1 },
  { name: "平成", kana: "へいせい", year: 1989, month: 1, day: 8 },
  { name: "昭和", kana: "しょうわ", year: 1926, month: 12, day: 25 },
  { name: "大正", kana: "たいしょう", year: 1912, month: 7, day: 30 },
  { name: "明治", kana: "めいじ", year: 1868, month: 1, day: 25 },
];

export interface JapaneseDate {
  era: string;
  eraKana: string;
  eraYear: number;
  yearKanji: string;
  yearKana: string;
  monthKanji: string;
  monthKana: string;
  dayKanji: string;
  dayKana: string;
  fullKanji: string;
  fullKana: string;
}

/** Converts a Gregorian date to Japanese era notation and kanji numerals. */
export function dateToJapanese(year: number, month: number, day: number): JapaneseDate | null {
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return null;
  }

  const era = ERA_STARTS.find(
    (start) =>
      year > start.year ||
      (year === start.year &&
        (month > start.month || (month === start.month && day >= start.day))),
  );

  const yearValue = era ? year - era.year + 1 : year;
  const yearNumber = numberToJapanese(yearValue);
  const monthNumber = numberToJapanese(month);
  const dayNumber = numberToJapanese(day);

  const eraName = era?.name ?? "西暦";
  const eraKana = era?.kana ?? "せいれき";
  const yearKanji = yearValue === 1 ? "元" : yearNumber.kanji;
  const yearKana = yearValue === 1 ? "がん" : yearNumber.kana;

  return {
    era: eraName,
    eraKana,
    eraYear: yearValue,
    yearKanji,
    yearKana,
    monthKanji: monthNumber.kanji,
    monthKana: monthNumber.kana,
    dayKanji: dayNumber.kanji,
    dayKana: dayNumber.kana,
    fullKanji: `${eraName}${yearKanji}年${monthNumber.kanji}月${dayNumber.kanji}日`,
    fullKana: `${eraKana}${yearKana}ねん${monthNumber.kana}がつ${dayNumber.kana}にち`,
  };
}
