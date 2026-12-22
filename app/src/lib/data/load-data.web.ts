import { parseLoreData } from "./parse";
import { fetchPublishedData } from "./remote-data";

import type { LoreData } from "@/lib/lore";

export async function loadLoreData(): Promise<LoreData> {
  const published = await fetchPublishedData();
  if (published) return published;
  const response = await fetch("/data.json", {
    headers: { accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(
      `data.json not found (${response.status}) — run \`bun run sync-data\` in app/ after building the pipeline.`,
    );
  }
  return parseLoreData(await response.json());
}
