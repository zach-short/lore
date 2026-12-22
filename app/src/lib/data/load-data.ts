import { parseLoreData } from "./parse";
import { fetchPublishedData } from "./remote-data";

import type { LoreData } from "@/lib/lore";

const snapshot = require("./snapshot.json") as unknown;

export async function loadLoreData(): Promise<LoreData> {
  const published = await fetchPublishedData();
  if (published) return published;
  return parseLoreData(snapshot);
}
