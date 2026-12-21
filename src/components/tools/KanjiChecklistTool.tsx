import { KanjiChecklist } from "@/components/tools/KanjiChecklist";
import { kanjiByLevel } from "@/lib/data.server";

/** Server wrapper: seeds the client checklist with the N5 list at build time. */
export function KanjiChecklistTool() {
  const rows = kanjiByLevel.N5.map((entry) => ({
    character: entry.character,
    reading: [...entry.onyomi.slice(0, 1), ...entry.kunyomi.slice(0, 1)].join(" / "),
    meaning: entry.meanings.slice(0, 2).join(", "),
  }));
  return <KanjiChecklist initialLevel="N5" initialRows={rows} />;
}
