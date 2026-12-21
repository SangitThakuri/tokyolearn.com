import type { ComponentType } from "react";
import type { ToolSlug } from "@/data/tools-catalog";
import { DailyChallenge } from "@/components/tools/DailyChallenge";
import { DateConverter } from "@/components/tools/DateConverter";
import { FuriganaGenerator } from "@/components/tools/FuriganaGenerator";
import {
  BodyPartsTool,
  ColorNamesTool,
  CounterReferenceTool,
  DirectionWordsTool,
  FamilyTermsTool,
  FoodDrinkTool,
  OnomatopoeiaTool,
  ProfessionsTool,
  TimeGuideTool,
  WeatherVocabTool,
} from "@/components/tools/ReferenceTools";
import { LevelFinder } from "@/components/tools/LevelFinder";
import { ShadowingPractice } from "@/components/tools/ShadowingPractice";
import { JlptCountdown } from "@/components/tools/JlptCountdown";
import { JlptScoreChecker } from "@/components/tools/JlptScoreChecker";
import { KanaChart } from "@/components/tools/KanaChart";
import { KanaConverter } from "@/components/tools/KanaConverter";
import { KanjiChecklistTool } from "@/components/tools/KanjiChecklistTool";
import { KanjiWorksheet } from "@/components/tools/KanjiWorksheet";
import { NumberToJapanese } from "@/components/tools/NumberToJapanese";
import { KanjiDictionary } from "@/components/tools/KanjiDictionary";
import { KanjiGrid } from "@/components/tools/KanjiGrid";
import { KanjiHighlighter } from "@/components/tools/KanjiHighlighter";
import { RomajiConverter } from "@/components/tools/RomajiConverter";
import { StreakTracker } from "@/components/tools/StreakTracker";
import { StudyTimer } from "@/components/tools/StudyTimer";
import { TextAnalyzer } from "@/components/tools/TextAnalyzer";
import { VerbConjugation } from "@/components/tools/VerbConjugation";

/** Maps registry slugs to their interactive client components. */
export const TOOL_COMPONENTS: Record<ToolSlug, ComponentType> = {
  "text-analyzer": TextAnalyzer,
  "kanji-highlighter": KanjiHighlighter,
  "kanji-dictionary": KanjiDictionary,
  "kanji-grid": KanjiGrid,
  "kana-chart": KanaChart,
  "kana-converter": KanaConverter,
  "romaji-converter": RomajiConverter,
  "jlpt-score-checker": JlptScoreChecker,
  "jlpt-countdown": JlptCountdown,
  "study-timer": StudyTimer,
  "furigana-generator": FuriganaGenerator,
  "number-to-japanese": NumberToJapanese,
  "date-converter": DateConverter,
  "kanji-checklist": KanjiChecklistTool,
  "kanji-worksheet": KanjiWorksheet,
  "daily-challenge": DailyChallenge,
  "streak-tracker": StreakTracker,
  "color-names": ColorNamesTool,
  "counter-reference": CounterReferenceTool,
  "body-parts": BodyPartsTool,
  "family-terms": FamilyTermsTool,
  "time-guide": TimeGuideTool,
  "direction-words": DirectionWordsTool,
  "weather-vocab": WeatherVocabTool,
  "food-drink": FoodDrinkTool,
  "professions": ProfessionsTool,
  "onomatopoeia": OnomatopoeiaTool,
  "verb-conjugation": VerbConjugation,
  "level-finder": LevelFinder,
  "shadowing-practice": ShadowingPractice,
};
