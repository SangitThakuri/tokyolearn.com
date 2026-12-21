/** Build-time registry of the curated grammar points in /data. */
import n5 from "../../data/grammar-n5.json";
import n4 from "../../data/grammar-n4.json";
import n3 from "../../data/grammar-n3.json";
import n2 from "../../data/grammar-n2.json";
import n1 from "../../data/grammar-n1.json";
import type { JlptLevel } from "@/types/japanese";

export interface GrammarText {
  readonly ja: string;
  readonly en: string;
}

export interface GrammarExample {
  readonly ja: string;
  readonly reading: string;
  readonly en: string;
}

export interface GrammarPoint {
  readonly id: string;
  readonly level: JlptLevel;
  readonly title: GrammarText;
  readonly pattern: string;
  readonly function: GrammarText;
  readonly explanation: GrammarText;
  readonly examples: readonly GrammarExample[];
}

export const grammarByLevel: Record<JlptLevel, readonly GrammarPoint[]> = {
  N5: n5 as unknown as readonly GrammarPoint[],
  N4: n4 as unknown as readonly GrammarPoint[],
  N3: n3 as unknown as readonly GrammarPoint[],
  N2: n2 as unknown as readonly GrammarPoint[],
  N1: n1 as unknown as readonly GrammarPoint[],
};

export function grammarForLevel(level: JlptLevel): readonly GrammarPoint[] {
  return grammarByLevel[level];
}
