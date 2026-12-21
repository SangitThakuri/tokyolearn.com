import { ReferenceBrowser } from "@/components/tools/ReferenceBrowser";
import { getReferenceDataset } from "@/data/reference-catalog";

/** Binds a reference dataset id to the generic browser for the tools registry. */
function referenceTool(id: string, initialGroup?: string) {
  return function ReferenceTopicTool() {
    const dataset = getReferenceDataset(id);
    return dataset?.kind === "topic" ? (
      <ReferenceBrowser dataset={dataset} initialGroup={initialGroup} />
    ) : null;
  };
}

export const ColorNamesTool = referenceTool("colors");
export const CounterReferenceTool = referenceTool("counters");
export const BodyPartsTool = referenceTool("body-parts");
export const FamilyTermsTool = referenceTool("family-terms");
export const TimeGuideTool = referenceTool("time-directions", "time");
export const DirectionWordsTool = referenceTool("time-directions", "direction");
export const WeatherVocabTool = referenceTool("weather");
export const FoodDrinkTool = referenceTool("food-drink");
export const ProfessionsTool = referenceTool("professions");
export const OnomatopoeiaTool = referenceTool("onomatopoeia");
