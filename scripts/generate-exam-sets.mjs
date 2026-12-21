/**
 * Generates extra past-paper-style practice sets from the versioned datasets.
 *
 * Each set reuses the curated grammar and reading questions from that level's
 * sample paper, and fills the vocabulary section with fresh, deterministic
 * questions drawn from the kanji and vocab JSON files. Every generated file is
 * a normal paper in data/exams/, so `npm run build` publishes it automatically.
 *
 * Run: node scripts/generate-exam-sets.mjs
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEVELS = ["N5", "N4", "N3", "N2", "N1"];
const SETS_PER_LEVEL = 10;

function readJson(relativePath) {
  return JSON.parse(readFileSync(path.join(ROOT, relativePath), "utf8"));
}

function rng(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, random) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function unique(values) {
  return [...new Set(values)];
}

function toHiragana(value) {
  return value
    .replace(/[ァ-ヶ]/g, (char) =>
      String.fromCodePoint((char.codePointAt(0) ?? 0) - 0x60),
    )
    .replace(/[-・.\s]/g, "");
}

function primaryReading(entry) {
  const kun = entry.kunyomi.find((reading) => reading && !/^[-.]+$/.test(reading));
  if (kun) return toHiragana(kun);
  const on = entry.onyomi.find(Boolean);
  return on ? toHiragana(on) : entry.character;
}

function choices(values) {
  return values.slice(0, 4).map((text, index) => ({
    label: String(index + 1),
    text,
  }));
}

function makeQuestion(id, type, section, prompt, choiceValues, correctIndex, explanation) {
  if (choiceValues.length !== 4 || new Set(choiceValues).size !== 4) return null;
  return {
    id,
    section,
    type,
    prompt,
    choices: choices(choiceValues),
    correctIndex,
    explanation,
  };
}

function buildVocabQuestions(kanji, vocab, random, paperId) {
  const questions = [];
  const used = { kanji: new Set(), vocab: new Set() };
  let number = 0;

  function nextId() {
    number += 1;
    return `${paperId}-q${String(number).padStart(2, "0")}`;
  }

  function pickKanji(filter = () => true) {
    const pool = shuffle(kanji.filter(filter), random);
    const target = pool.find((item) => !used.kanji.has(item.character));
    if (target) used.kanji.add(target.character);
    return target;
  }

  function pickVocab(filter = () => true) {
    const pool = shuffle(vocab.filter(filter), random);
    const target = pool.find(
      (item) => !used.vocab.has(`${item.word}:${item.reading}`),
    );
    if (target) used.vocab.add(`${target.word}:${target.reading}`);
    return target;
  }

  // 1. Kanji → reading, with plausible same-level distractors.
  const readingTarget = pickKanji(
    (item) => primaryReading(item) !== item.character && item.meanings.length > 0,
  );
  if (readingTarget) {
    const answer = primaryReading(readingTarget);
    const distractors = shuffle(
      unique(kanji.map(primaryReading)).filter(
        (reading) => reading !== answer && reading !== readingTarget.character,
      ),
      random,
    ).slice(0, 3);
    const options = shuffle([answer, ...distractors], random);
    const question = makeQuestion(
      nextId(),
      "kanji-reading",
      "vocab",
      {
        ja: `「${readingTarget.character}」の読み方として正しいものはどれですか。`,
        en: `Which is the correct reading of ${readingTarget.character}?`,
      },
      options,
      options.indexOf(answer),
      {
        ja: `「${readingTarget.character}」は「${answer}」と読み、${readingTarget.meanings[0]} という意味です。`,
        en: `${readingTarget.character} is read ${answer} and means "${readingTarget.meanings[0]}".`,
      },
    );
    if (question) questions.push(question);
  }

  // 2. Kana → kanji spelling.
  const spellingTarget = pickVocab(
    (item) => /[一-龯]/.test(item.word) && /^[ぁ-んァ-ヶー]+$/.test(item.reading),
  );
  if (spellingTarget) {
    const distractors = shuffle(
      unique(
        vocab
          .filter((item) => /[一-龯]/.test(item.word))
          .map((item) => item.word)
          .filter((word) => word !== spellingTarget.word),
      ),
      random,
    ).slice(0, 3);
    const options = shuffle([spellingTarget.word, ...distractors], random);
    const question = makeQuestion(
      nextId(),
      "orthography",
      "vocab",
      {
        ja: `「${spellingTarget.reading}」を漢字で書くとどれですか。`,
        en: `Which kanji spells ${spellingTarget.reading}?`,
      },
      options,
      options.indexOf(spellingTarget.word),
      {
        ja: `「${spellingTarget.word}」は「${spellingTarget.reading}」と読み、${spellingTarget.meaning} という意味です。`,
        en: `${spellingTarget.word} is read ${spellingTarget.reading} and means "${spellingTarget.meaning}".`,
      },
    );
    if (question) questions.push(question);
  }

  // 3. Word → meaning.
  const meaningTarget = pickVocab((item) => item.meaning.length > 2);
  if (meaningTarget) {
    const distractors = shuffle(
      unique(
        vocab
          .map((item) => item.meaning)
          .filter(
            (meaning) =>
              meaning !== meaningTarget.meaning && meaning.length > 2,
          ),
      ),
      random,
    ).slice(0, 3);
    const options = shuffle([meaningTarget.meaning, ...distractors], random);
    const question = makeQuestion(
      nextId(),
      "usage",
      "vocab",
      {
        ja: `「${meaningTarget.word}」の意味はどれですか。`,
        en: `What does ${meaningTarget.word} mean?`,
      },
      options,
      options.indexOf(meaningTarget.meaning),
      {
        ja: `「${meaningTarget.word}」（${meaningTarget.reading}）は ${meaningTarget.meaning} という意味です。`,
        en: `${meaningTarget.word} (${meaningTarget.reading}) means "${meaningTarget.meaning}".`,
      },
    );
    if (question) questions.push(question);
  }

  // 4. Meaning → word.
  const wordTarget = pickVocab(
    (item) => item.meaning.length > 2 && /verb/.test(item.partOfSpeech),
  );
  if (wordTarget) {
    const distractors = shuffle(
      unique(
        vocab
          .filter((item) => /verb/.test(item.partOfSpeech))
          .map((item) => item.word)
          .filter((word) => word !== wordTarget.word),
      ),
      random,
    ).slice(0, 3);
    const options = shuffle([wordTarget.word, ...distractors], random);
    const question = makeQuestion(
      nextId(),
      "contextual-expression",
      "vocab",
      {
        ja: `「${wordTarget.meaning}」という意味の動詞はどれですか。`,
        en: `Which verb means "${wordTarget.meaning}"?`,
      },
      options,
      options.indexOf(wordTarget.word),
      {
        ja: `「${wordTarget.word}」（${wordTarget.reading}）は ${wordTarget.meaning} という意味の動詞です。`,
        en: `${wordTarget.word} (${wordTarget.reading}) is the verb meaning "${wordTarget.meaning}".`,
      },
    );
    if (question) questions.push(question);
  }

  // 5. Kanji → meaning.
  const kanjiMeaningTarget = pickKanji((item) => item.meanings[0]?.length > 1);
  if (kanjiMeaningTarget) {
    const answer = kanjiMeaningTarget.meanings[0];
    const distractors = shuffle(
      unique(
        kanji
          .map((item) => item.meanings[0])
          .filter((meaning) => meaning && meaning !== answer && meaning.length > 1),
      ),
      random,
    ).slice(0, 3);
    const options = shuffle([answer, ...distractors], random);
    const question = makeQuestion(
      nextId(),
      "paraphrase",
      "vocab",
      {
        ja: `「${kanjiMeaningTarget.character}」の意味はどれですか。`,
        en: `What does the kanji ${kanjiMeaningTarget.character} mean?`,
      },
      options,
      options.indexOf(answer),
      {
        ja: `「${kanjiMeaningTarget.character}」は ${answer} という意味です。`,
        en: `${kanjiMeaningTarget.character} means "${answer}".`,
      },
    );
    if (question) questions.push(question);
  }

  // 6. A second reading item for extra coverage.
  const secondReading = pickKanji(
    (item) => primaryReading(item) !== item.character && item.meanings.length > 0,
  );
  if (secondReading) {
    const answer = primaryReading(secondReading);
    const distractors = shuffle(
      unique(kanji.map(primaryReading)).filter(
        (reading) => reading !== answer && reading !== secondReading.character,
      ),
      random,
    ).slice(0, 3);
    const options = shuffle([answer, ...distractors], random);
    const question = makeQuestion(
      nextId(),
      "kanji-reading",
      "vocab",
      {
        ja: `「${secondReading.character}」の読み方として正しいものはどれですか。`,
        en: `Which is the correct reading of ${secondReading.character}?`,
      },
      options,
      options.indexOf(answer),
      {
        ja: `「${secondReading.character}」は「${answer}」と読み、${secondReading.meanings[0]} という意味です。`,
        en: `${secondReading.character} is read ${answer} and means "${secondReading.meanings[0]}".`,
      },
    );
    if (question) questions.push(question);
  }

  return questions;
}

function copyCuratedQuestions(samplePapers, section, count, paperId) {
  const source = samplePapers.flatMap((paper) =>
    paper.questions.filter((question) => question.section === section),
  );
  return source.slice(0, count).map((question, index) => ({
    ...question,
    id: `${paperId}-curated-${section}-${String(index + 1).padStart(2, "0")}`,
    ...(question.passageId
      ? { passageId: `${paperId}-passage-01` }
      : {}),
  }));
}

let written = 0;

for (const [levelIndex, level] of LEVELS.entries()) {
  const suffix = level.toLowerCase();
  const kanji = readJson(`data/kanji-${suffix}.json`);
  const vocab = readJson(`data/vocab-${suffix}.json`);

  const sampleFiles = readdirSync(path.join(ROOT, "data", "exams"))
    .filter(
      (file) => file.startsWith(`${suffix}-sample-`) && file.endsWith(".json"),
    )
    .sort();
  const samplePapers = sampleFiles.map((file) =>
    readJson(`data/exams/${file}`),
  );
  if (samplePapers.length === 0) {
    throw new Error(`No sample paper found for ${level}`);
  }

  for (let setNumber = 1; setNumber <= SETS_PER_LEVEL; setNumber++) {
    const paperId = `${suffix}-set-${String(setNumber).padStart(2, "0")}`;
    const random = rng(levelIndex * 1000 + setNumber);
    const vocabQuestions = buildVocabQuestions(kanji, vocab, random, paperId);
    const grammarQuestions = copyCuratedQuestions(
      samplePapers,
      "grammar",
      3,
      paperId,
    );
    const readingQuestions = copyCuratedQuestions(
      samplePapers,
      "reading",
      3,
      paperId,
    );
    const passage = samplePapers[0].passages[0];

    const paper = {
      id: paperId,
      level,
      session: `Set ${String(setNumber).padStart(2, "0")}`,
      title: {
        ja: `JLPT ${level} 練習問題集 ${String(setNumber).padStart(2, "0")}`,
        en: `JLPT ${level} Practice Set ${String(setNumber).padStart(2, "0")}`,
      },
      description: {
        ja: "過去問題風の練習問題集です。語彙・文法・読解をまとめて復習できます。",
        en: "A mixed review set: fresh vocabulary questions from the open datasets plus curated grammar and reading practice.",
      },
      passages: [
        {
          ...passage,
          id: `${paperId}-passage-01`,
        },
      ],
      questions: [...vocabQuestions, ...grammarQuestions, ...readingQuestions],
    };

    writeFileSync(
      path.join(ROOT, "data", "exams", `${paperId}.json`),
      `${JSON.stringify(paper, null, 2)}\n`,
    );
    written += 1;
  }
}

console.log(`Generated ${written} practice sets in data/exams/.`);
