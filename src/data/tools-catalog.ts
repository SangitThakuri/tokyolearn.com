/**
 * Single source of truth for the /tools hub, the static [slug] route, metadata,
 * and the sitemap. Adding a tool here is enough to publish its page on build.
 */

export const TOOL_CATEGORIES = [
  {
    id: "kanji-lookup",
    label: "Kanji & Lookup",
    jaLabel: "漢字・検索",
    description: "Highlights, search, and browse the N5–N1 kanji datasets.",
    icon: "漢",
  },
  {
    id: "quizzes-games",
    label: "Quizzes & Games",
    jaLabel: "クイズ・ゲーム",
    description: "Exam-readiness checks and quick JLPT challenges.",
    icon: "試",
  },
  {
    id: "text-converters",
    label: "Text & Converters",
    jaLabel: "文章・変換",
    description: "Analyze scripts, learn kana, and convert Japanese text.",
    icon: "文",
  },
  {
    id: "reference-study",
    label: "Reference & Study",
    jaLabel: "参考・学習",
    description: "Study planning, official pass marks, and focus sessions.",
    icon: "学",
  },
] as const;

export type ToolCategoryId = (typeof TOOL_CATEGORIES)[number]["id"];
export type ToolCategoryFilter = ToolCategoryId | "all";

export interface ToolCategory {
  readonly id: ToolCategoryId;
  readonly label: string;
  readonly jaLabel: string;
  readonly description: string;
  readonly icon: string;
}

export interface ToolEntry {
  readonly slug: string;
  readonly path: string;
  readonly title: string;
  readonly jaTitle: string;
  readonly category: ToolCategoryId;
  readonly icon: string;
  readonly summary: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly badge?: string;
  readonly datasetIds?: readonly string[];
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
}

export function toolPath(slug: string): string {
  return `/tools/${slug}/`;
}

export const TOOLS = [
  {
    slug: "text-analyzer",
    path: toolPath("text-analyzer"),
    title: "Japanese text analyzer",
    jaTitle: "文章分析",
    category: "text-converters",
    icon: "文字",
    summary: "Count scripts, punctuation, and the N5–N1 kanji mix in any pasted text.",
    description:
      "Paste Japanese text to see kanji, hiragana, katakana, romaji/ASCII, and punctuation counts, plus an estimated JLPT level breakdown for its kanji.",
    keywords: ["count", "kanji", "script", "punctuation", "analysis", "文字", "分析"],
    datasetIds: ["kanji-n5", "kanji-n4", "kanji-n3", "kanji-n2", "kanji-n1"],
    seo: {
      title: "Japanese Text Analyzer — Count Kanji, Kana & JLPT Levels",
      description:
        "Paste Japanese text to count kanji, hiragana, katakana, romaji/ASCII, and punctuation, with an N5–N1 JLPT kanji breakdown.",
    },
  },
  {
    slug: "kanji-highlighter",
    path: toolPath("kanji-highlighter"),
    title: "Kanji highlighter",
    jaTitle: "漢字ハイライト",
    category: "kanji-lookup",
    icon: "蛍",
    summary: "Color-code every kanji in your text by JLPT level and inspect it instantly.",
    description:
      "See N5–N1 kanji color-coded inside pasted Japanese text. Click any highlighted character for its readings, meanings, and example words.",
    keywords: ["highlight", "colors", "reading", "meaning", "漢字", "色分け"],
    datasetIds: ["kanji-n5", "kanji-n4", "kanji-n3", "kanji-n2", "kanji-n1"],
    seo: {
      title: "Kanji Highlighter — Color Japanese Text by JLPT Level",
      description:
        "Highlight kanji in any Japanese text by N5–N1 level and click each character to inspect readings, meanings, and examples.",
    },
  },
  {
    slug: "kanji-dictionary",
    path: toolPath("kanji-dictionary"),
    title: "Kanji dictionary",
    jaTitle: "漢字辞典",
    category: "kanji-lookup",
    icon: "辞",
    summary: "Search 2,383 kanji by character, kana reading, or English meaning.",
    description:
      "Look up any kanji across N5–N1 by its character, on’yomi or kun’yomi reading, or English meaning. Results include level, readings, and examples.",
    keywords: ["dictionary", "search", "reading", "meaning", "辞書", "検索"],
    datasetIds: ["kanji-n5", "kanji-n4", "kanji-n3", "kanji-n2", "kanji-n1"],
    seo: {
      title: "Kanji Dictionary — Search N5–N1 by Reading or Meaning",
      description:
        "Search the full TokyoLearn kanji dataset by character, kana reading, or English meaning across every JLPT level.",
    },
  },
  {
    slug: "kanji-grid",
    path: toolPath("kanji-grid"),
    title: "Kanji grid",
    jaTitle: "漢字グリッド",
    category: "kanji-lookup",
    icon: "盤",
    summary: "A compact, clickable grid of every kanji, filterable by level.",
    description:
      "Browse the complete kanji set as a dense grid. Filter by JLPT level or search by character and meaning, then open any kanji for full details.",
    keywords: ["grid", "browse", "level", "filter", "一覧", "グリッド"],
    datasetIds: ["kanji-n5", "kanji-n4", "kanji-n3", "kanji-n2", "kanji-n1"],
    seo: {
      title: "Kanji Grid — Browse Every JLPT N5–N1 Kanji",
      description:
        "A compact, clickable kanji grid with JLPT level filters and quick links to readings, meanings, and examples.",
    },
  },
  {
    slug: "kana-chart",
    path: toolPath("kana-chart"),
    title: "Kana chart",
    jaTitle: "五十音図",
    category: "text-converters",
    icon: "あ",
    summary: "Interactive hiragana and katakana charts with ja-JP audio.",
    description:
      "Explore gojūon, dakuten, and yōon in hiragana or katakana. Tap any cell to hear it pronounced, or print the chart for your desk.",
    keywords: ["gojūon", "hiragana", "katakana", "dakuten", "yōon", "audio", "五十音"],
    seo: {
      title: "Interactive Kana Chart — Hiragana, Katakana & Audio",
      description:
        "Browse gojūon, dakuten, and yōon charts in hiragana and katakana with Japanese audio and print-friendly styling.",
    },
  },
  {
    slug: "kana-converter",
    path: toolPath("kana-converter"),
    title: "Kana converter",
    jaTitle: "かな変換",
    category: "text-converters",
    icon: "かな",
    summary: "Instant hiragana ↔ katakana conversion with one-click copy.",
    description:
      "Switch between hiragana and katakana as you type, with optional romaji support and a copy button for the result.",
    keywords: ["hiragana", "katakana", "convert", "copy", "かな", "カナ", "変換"],
    seo: {
      title: "Hiragana ↔ Katakana Converter — Copy Instantly",
      description:
        "Convert between hiragana and katakana instantly in your browser, with optional romaji input and one-click copy.",
    },
  },
  {
    slug: "romaji-converter",
    path: toolPath("romaji-converter"),
    title: "Romaji converter",
    jaTitle: "ローマ字変換",
    category: "text-converters",
    icon: "R",
    summary: "Turn kana and Japanese text into Hepburn-style romaji.",
    description:
      "Convert hiragana and katakana to Hepburn romaji instantly. Kanji are approximated using their N5–N1 dictionary readings.",
    keywords: ["romaji", "hepburn", "transliterate", "copy", "ローマ字"],
    seo: {
      title: "Japanese to Romaji Converter — Hepburn style",
      description:
        "Convert kana to Hepburn romaji instantly. Paste Japanese text and copy the transliteration with one click.",
    },
  },
  {
    slug: "jlpt-score-checker",
    path: toolPath("jlpt-score-checker"),
    title: "JLPT score checker",
    jaTitle: "合格判定",
    category: "quizzes-games",
    icon: "合",
    summary: "Check total and sectional scores against official JLPT pass marks.",
    description:
      "Enter your N5–N1 section scores and see whether you meet the official overall pass mark and every sectional minimum.",
    keywords: ["score", "pass", "fail", "result", "official", "合格", "点数"],
    datasetIds: ["jlpt-overview"],
    seo: {
      title: "JLPT Score Checker — Overall & Sectional Pass Marks",
      description:
        "Enter your JLPT section scores for N5–N1 and check them against the official overall and sectional pass marks.",
    },
  },
  {
    slug: "jlpt-countdown",
    path: toolPath("jlpt-countdown"),
    title: "JLPT countdown",
    jaTitle: "試験カウントダウン",
    category: "quizzes-games",
    icon: "日",
    summary: "Count down to the July and December JLPT test windows.",
    description:
      "See a live countdown to the next JLPT test day, with the upcoming July and December windows and a quick level selector.",
    keywords: ["countdown", "exam date", "july", "december", "timer", "試験日"],
    datasetIds: ["jlpt-overview"],
    seo: {
      title: "JLPT Countdown — Days Until the Next Exam",
      description:
        "A live countdown to upcoming July and December JLPT test windows with a quick level selector.",
    },
  },
  {
    slug: "study-timer",
    path: toolPath("study-timer"),
    title: "Study timer",
    jaTitle: "勉強タイマー",
    category: "reference-study",
    icon: "⏱",
    summary: "Custom Pomodoro focus and break sessions saved in this browser.",
    description:
      "Run a customizable focus and break timer with sound and visual alerts, plus a session counter stored locally in localStorage.",
    keywords: ["pomodoro", "focus", "break", "timer", "sessions", "タイマー"],
    seo: {
      title: "Pomodoro Study Timer — Focus & Break Sessions",
      description:
        "A customizable Pomodoro study timer with sound alerts, visual cues, and a session counter saved in your browser.",
    },
  },
  {
    slug: "furigana-generator",
    path: toolPath("furigana-generator"),
    title: "Furigana generator",
    jaTitle: "ふりがな生成器",
    category: "text-converters",
    icon: "ふ",
    summary: "Add kana readings above the kanji in any Japanese text.",
    description:
      "Paste Japanese text and get instant furigana from the N5–N1 kanji dictionary. Copy the ruby HTML or a plain-text version with readings.",
    keywords: ["furigana", "ruby", "reading", "kana", "ふりがな", "振り仮名"],
    datasetIds: ["kanji-n5", "kanji-n4", "kanji-n3", "kanji-n2", "kanji-n1"],
    seo: {
      title: "Furigana Generator — Add Kana Readings to Japanese Text",
      description:
        "Generate furigana for any Japanese text using the N5–N1 kanji readings. Copy ruby HTML or plain text with readings instantly.",
    },
  },
  {
    slug: "number-to-japanese",
    path: toolPath("number-to-japanese"),
    title: "Number to Japanese",
    jaTitle: "数字を日本語に",
    category: "text-converters",
    icon: "数",
    summary: "Convert numbers to kanji numerals and kana readings, up to 999 billion.",
    description:
      "Turn any whole number into Japanese kanji numerals with the matching kana reading. Handles 万, 億 and 兆 groups with correct rendaku.",
    keywords: ["number", "kanji numerals", "counting", "kana", "数字", "漢数字"],
    seo: {
      title: "Number to Japanese — Kanji Numerals & Kana Readings",
      description:
        "Convert numbers to Japanese kanji numerals and kana readings instantly, from zero up to 999,999,999,999.",
    },
  },
  {
    slug: "date-converter",
    path: toolPath("date-converter"),
    title: "Japanese date converter",
    jaTitle: "日付変換",
    category: "reference-study",
    icon: "日",
    summary: "Convert a Gregorian date to Japanese era notation and kanji dates.",
    description:
      "See any date as 令和/平成/昭和/大正/明治 with kanji numerals and a kana reading, including the 元 convention for a first year.",
    keywords: ["date", "era", "reiwa", "heisei", "kanji date", "日付", "元号"],
    seo: {
      title: "Japanese Date Converter — Reiwa, Heisei & Kanji Dates",
      description:
        "Convert any Gregorian date into Japanese era notation with kanji numerals and kana readings. Includes Reiwa, Heisei, Showa, Taisho and Meiji.",
    },
  },
  {
    slug: "kanji-checklist",
    path: toolPath("kanji-checklist"),
    title: "N5 kanji checklist",
    jaTitle: "N5漢字チェックリスト",
    category: "reference-study",
    icon: "✓",
    summary: "A printable checklist of every JLPT N5 kanji with readings and meanings.",
    description:
      "Track which N5 kanji you have reviewed. Switch levels, tick characters, and print a clean checklist for offline study.",
    keywords: ["checklist", "N5 kanji", "printable", "list", "チェックリスト", "一覧"],
    datasetIds: ["kanji-n5", "kanji-n4", "kanji-n3", "kanji-n2", "kanji-n1"],
    seo: {
      title: "Printable JLPT N5 Kanji Checklist — 84 Characters",
      description:
        "A free printable N5 kanji checklist with readings and meanings. Track your progress across all five JLPT levels.",
    },
  },
  {
    slug: "kanji-worksheet",
    path: toolPath("kanji-worksheet"),
    title: "Kanji worksheet generator",
    jaTitle: "漢字練習帳",
    category: "reference-study",
    icon: "✎",
    summary: "Generate printable handwriting worksheets for any JLPT level.",
    description:
      "Pick a level and 10, 20 or 30 kanji. Get a print-friendly grid with each character, its reading, meaning and blank boxes for handwriting practice.",
    keywords: ["worksheet", "handwriting", "printable", "kanji practice", "練習帳", "書き取り"],
    datasetIds: ["kanji-n5", "kanji-n4", "kanji-n3", "kanji-n2", "kanji-n1"],
    seo: {
      title: "Kanji Worksheet Generator — Printable JLPT Practice Sheets",
      description:
        "Create free printable kanji worksheets from the N5–N1 datasets with reading, meaning and handwriting grids.",
    },
  },
  {
    slug: "daily-challenge",
    path: toolPath("daily-challenge"),
    title: "Daily kanji challenge",
    jaTitle: "毎日の漢字チャレンジ",
    category: "quizzes-games",
    icon: "⚡",
    summary: "Ten fresh kanji questions every day, with an automatic study streak.",
    description:
      "A new deterministic set of ten kanji questions each day. Finish it to log a study day and keep your streak alive — no account required.",
    keywords: ["daily", "challenge", "kanji quiz", "streak", "毎日", "チャレンジ"],
    datasetIds: ["kanji-n5", "kanji-n4", "kanji-n3", "kanji-n2", "kanji-n1"],
    seo: {
      title: "Daily Kanji Challenge — 10 Questions a Day",
      description:
        "Take a fresh ten-question kanji quiz every day and build a study streak, all in your browser with no account.",
    },
  },
  {
    slug: "streak-tracker",
    path: toolPath("streak-tracker"),
    title: "Study streak tracker",
    jaTitle: "学習ストリーク",
    category: "reference-study",
    icon: "🔥",
    summary: "Mark the days you studied and see your current and longest streaks.",
    description:
      "A simple five-week calendar for your Japanese study habit. Tap a day to mark it, and track current streak, longest streak and the last seven days.",
    keywords: ["streak", "habit", "calendar", "study tracker", "ストリーク", "習慣"],
    seo: {
      title: "Japanese Study Streak Tracker — Build a Daily Habit",
      description:
        "Track your daily Japanese study streak in a simple calendar, with current streak, longest streak and weekly consistency.",
    },
  },
  {
    slug: "color-names",
    path: toolPath("color-names"),
    title: "Japanese color names",
    jaTitle: "色の名前",
    category: "reference-study",
    icon: "色",
    summary: "Traditional and modern Japanese colors with kanji and readings.",
    description:
      "Browse Japanese color words with kanji, kana readings, romaji and example phrases, grouped into basic and derived colors.",
    keywords: ["colors", "色", "iro", "vocabulary", "色の名前"],
    datasetIds: ["colors"],
    seo: {
      title: "Japanese Color Names — Kanji, Readings & Examples",
      description:
        "Learn Japanese color names with kanji, kana readings, romaji and example phrases, from basic colors to traditional shades.",
    },
  },
  {
    slug: "counter-reference",
    path: toolPath("counter-reference"),
    title: "Japanese counters",
    jaTitle: "助数詞",
    category: "reference-study",
    icon: "個",
    summary: "Counters for people, objects, animals and more, with examples.",
    description:
      "Look up Japanese counter suffixes by group, with readings, romaji and example phrases for counting people, objects and animals.",
    keywords: ["counters", "助数詞", "counting", "numbers", "個"],
    datasetIds: ["counters"],
    seo: {
      title: "Japanese Counters Reference — 助数詞 with Examples",
      description:
        "Browse Japanese counters by group with kanji, readings, romaji and example phrases for counting people, objects and animals.",
    },
  },
  {
    slug: "body-parts",
    path: toolPath("body-parts"),
    title: "Japanese body parts",
    jaTitle: "体の部位",
    category: "reference-study",
    icon: "体",
    summary: "Head-to-toe body vocabulary with kanji, readings and examples.",
    description:
      "Learn the Japanese words for body parts with kanji, kana readings, romaji and short example phrases.",
    keywords: ["body parts", "体", "vocabulary", "head to toe"],
    datasetIds: ["body-parts"],
    seo: {
      title: "Japanese Body Parts Vocabulary — Kanji & Readings",
      description:
        "A searchable list of Japanese body part words with kanji, kana readings, romaji and example phrases.",
    },
  },
  {
    slug: "family-terms",
    path: toolPath("family-terms"),
    title: "Japanese family terms",
    jaTitle: "家族の呼び方",
    category: "reference-study",
    icon: "家",
    summary: "Immediate, extended and honorific family vocabulary.",
    description:
      "Look up Japanese family terms with kanji, readings and notes on when to use neutral versus honorific forms.",
    keywords: ["family", "家族", "honorific", "vocabulary"],
    datasetIds: ["family-terms"],
    seo: {
      title: "Japanese Family Terms — Kanji, Readings & Honorific Forms",
      description:
        "Browse Japanese family vocabulary with kanji, readings and guidance on neutral and honorific forms.",
    },
  },
  {
    slug: "time-guide",
    path: toolPath("time-guide"),
    title: "Japanese time expressions",
    jaTitle: "時間の表現",
    category: "reference-study",
    icon: "時",
    summary: "Hours, minutes, days, months and relative time expressions.",
    description:
      "A searchable guide to Japanese time words with kanji, readings, romaji and examples — from 時 and 分 to 昨日 and 来週.",
    keywords: ["time", "時間", "days", "months", "relative time"],
    datasetIds: ["time-directions"],
    seo: {
      title: "Japanese Time Expressions — Hours, Days & Months",
      description:
        "Learn Japanese time vocabulary with kanji, kana readings and examples for hours, minutes, days, months and relative time.",
    },
  },
  {
    slug: "direction-words",
    path: toolPath("direction-words"),
    title: "Japanese direction words",
    jaTitle: "方向の言葉",
    category: "reference-study",
    icon: "向",
    summary: "Left, right, up, down, inside, outside and compass directions.",
    description:
      "Learn Japanese directional and positional words with kanji, readings, romaji and example phrases.",
    keywords: ["directions", "方向", "left right", "位置", "compass"],
    datasetIds: ["time-directions"],
    seo: {
      title: "Japanese Direction Words — Left, Right, Compass & Position",
      description:
        "Browse Japanese direction and position vocabulary with kanji, kana readings and example phrases.",
    },
  },
  {
    slug: "weather-vocab",
    path: toolPath("weather-vocab"),
    title: "Japanese weather vocabulary",
    jaTitle: "天気の言葉",
    category: "reference-study",
    icon: "天",
    summary: "Weather, seasons and temperature words with example phrases.",
    description:
      "Learn Japanese weather and seasonal vocabulary with kanji, readings, romaji and example sentences.",
    keywords: ["weather", "天気", "seasons", "vocabulary"],
    datasetIds: ["weather"],
    seo: {
      title: "Japanese Weather Vocabulary — Kanji, Readings & Seasons",
      description:
        "A searchable Japanese weather and season word list with kanji, kana readings and example phrases.",
    },
  },
  {
    slug: "food-drink",
    path: toolPath("food-drink"),
    title: "Japanese food & drink",
    jaTitle: "食べ物・飲み物",
    category: "reference-study",
    icon: "食",
    summary: "Everyday food, drink and restaurant vocabulary.",
    description:
      "Browse Japanese food and drink words with kanji, readings, romaji and example phrases for everyday meals and restaurants.",
    keywords: ["food", "飲食", "restaurant", "vocabulary", "食べ物"],
    datasetIds: ["food-drink"],
    seo: {
      title: "Japanese Food & Drink Vocabulary — Kanji & Readings",
      description:
        "Learn Japanese food and drink words with kanji, kana readings and example phrases for everyday meals.",
    },
  },
  {
    slug: "professions",
    path: toolPath("professions"),
    title: "Japanese professions",
    jaTitle: "職業",
    category: "reference-study",
    icon: "職",
    summary: "Jobs and professions with kanji, readings and examples.",
    description:
      "Look up Japanese job and profession words with kanji, kana readings, romaji and short example phrases.",
    keywords: ["professions", "職業", "jobs", "work", "vocabulary"],
    datasetIds: ["professions"],
    seo: {
      title: "Japanese Professions Vocabulary — Jobs with Kanji & Readings",
      description:
        "Browse Japanese profession and job words with kanji, kana readings and example phrases.",
    },
  },
  {
    slug: "verb-conjugation",
    path: toolPath("verb-conjugation"),
    title: "Japanese verb conjugation",
    jaTitle: "動詞の活用",
    category: "reference-study",
    icon: "動",
    summary: "Reference tables for godan, ichidan, する, 来る and 行く verbs.",
    description:
      "See the dictionary, ます, ない, て, た, ば, volitional and ている forms side by side for every Japanese verb group, with audio.",
    keywords: ["conjugation", "verb", "godan", "ichidan", "活用", "動詞"],
    seo: {
      title: "Japanese Verb Conjugation Tables — Godan, Ichidan & Irregular",
      description:
        "Complete Japanese verb conjugation tables for godan, ichidan, する, 来る and 行く verbs with eight common forms and audio.",
    },
  },
  {
    slug: "onomatopoeia",
    path: toolPath("onomatopoeia"),
    title: "Japanese onomatopoeia",
    jaTitle: "オノマトペ",
    category: "reference-study",
    icon: "音",
    summary: "Giongo and gitaigo words with readings and example sentences.",
    description:
      "Explore Japanese sound words and state words with kana readings, romaji and examples. Filter between giongo and gitaigo.",
    keywords: ["onomatopoeia", "giongo", "gitaigo", "オノマトペ", "擬音語", "擬態語"],
    datasetIds: ["onomatopoeia"],
    seo: {
      title: "Japanese Onomatopoeia — Giongo & Gitaigo with Examples",
      description:
        "Learn Japanese onomatopoeia: sound words (giongo) and state words (gitaigo) with readings, romaji and example sentences.",
    },
  },
  {
    slug: "level-finder",
    path: toolPath("level-finder"),
    title: "Find your JLPT level",
    jaTitle: "レベル診断",
    category: "quizzes-games",
    icon: "診",
    summary: "Four questions to find your starting level and a study plan.",
    description:
      "Not sure where to begin? Answer four quick questions and get a recommended JLPT level with a personalized next-step plan and links to the right tools.",
    keywords: ["level check", "placement", "which JLPT level", "level quiz", "レベル診断"],
    seo: {
      title: "Find Your Japanese Level — 4-Question JLPT Placement Quiz",
      description:
        "A free four-question quiz that recommends your starting JLPT level and gives you a focused study plan with the right practice tools.",
    },
  },
  {
    slug: "shadowing-practice",
    path: toolPath("shadowing-practice"),
    title: "Shadowing practice",
    jaTitle: "シャドーイング",
    category: "quizzes-games",
    icon: "話",
    summary: "Listen to a sentence, repeat it, and get a rough speech score.",
    description:
      "Practise Japanese speaking alone: listen to a graded sentence at slow speed, say it into your microphone, and compare what your browser heard with the target.",
    keywords: ["shadowing", "speaking", "pronunciation", "speech recognition", "シャドーイング", "発音"],
    seo: {
      title: "Japanese Shadowing Practice — Speak & Score in Your Browser",
      description:
        "Practise Japanese shadowing with audio and browser speech recognition. Listen, repeat and compare your pronunciation with the target sentence.",
    },
  },
] as const satisfies readonly ToolEntry[];

export type ToolSlug = (typeof TOOLS)[number]["slug"];

export function getToolBySlug(slug: string): ToolEntry | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}

export function getCategoryById(id: ToolCategoryFilter): ToolCategory | undefined {
  if (id === "all") return undefined;
  return TOOL_CATEGORIES.find((category) => category.id === id);
}

export function filterTools(
  query: string,
  category: ToolCategoryFilter,
): ToolEntry[] {
  const needle = query.trim().toLowerCase();
  return TOOLS.filter((tool) => {
    if (category !== "all" && tool.category !== category) return false;
    if (!needle) return true;
    const haystack = [
      tool.title,
      tool.jaTitle,
      tool.summary,
      tool.description,
      ...tool.keywords,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}
