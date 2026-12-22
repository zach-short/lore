import type { LoreData } from "@/lib/lore";

export class DataShapeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DataShapeError";
  }
}

export function parseLoreData(raw: unknown): LoreData {
  if (typeof raw !== "object" || raw === null) {
    throw new DataShapeError("data.json is not an object");
  }
  const data = raw as Partial<LoreData>;
  if (!Array.isArray(data.members) || !Array.isArray(data.films)) {
    throw new DataShapeError("data.json is missing members/films arrays");
  }
  if (typeof data.generated_at !== "string") {
    throw new DataShapeError("data.json is missing generated_at");
  }
  return data as LoreData;
}
