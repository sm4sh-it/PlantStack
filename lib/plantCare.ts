export type UrgencyLevel = "overdue" | "today" | "soon" | "ok";

/** Parse an optional bounded integer from form/API input (`undefined` skips update on PUT, `null` clears). */
export function parseOptionalBoundedInt(
  raw: unknown,
  min: number,
  max: number
): number | null | undefined {
  if (raw === undefined) return undefined;
  if (raw === null || raw === "") return null;
  const num = typeof raw === "number" ? raw : Number(String(raw).trim().replace(",", "."));
  if (!Number.isFinite(num)) return null;
  const rounded = Math.round(num);
  return Math.min(max, Math.max(min, rounded));
}

export function parsePlantClimateFields(data: Record<string, unknown>) {
  let minTemp = parseOptionalBoundedInt(data.minTemp, -30, 60);
  let maxTemp = parseOptionalBoundedInt(data.maxTemp, -30, 60);
  if (
    typeof minTemp === "number" &&
    typeof maxTemp === "number" &&
    minTemp > maxTemp
  ) {
    [minTemp, maxTemp] = [maxTemp, minTemp];
  }
  const minHumidity = parseOptionalBoundedInt(data.minHumidity, 0, 100);
  return { minTemp, maxTemp, minHumidity };
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function getDaysLeft(
  last: Date | string | null | undefined,
  interval: number | null | undefined,
  now: Date = new Date()
): number | null {
  if (!interval || !last) return null;
  const due = addDays(new Date(last), interval);
  const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dueDate = new Date(due.getFullYear(), due.getMonth(), due.getDate());
  return Math.round((dueDate.getTime() - nowDate.getTime()) / (1000 * 60 * 60 * 24));
}

export function getUrgency(days: number | null): UrgencyLevel {
  if (days === null) return "ok";
  if (days < 0) return "overdue";
  if (days === 0) return "today";
  if (days <= 2) return "soon";
  return "ok";
}

export interface PlantCareSchedule {
  lastWatered: Date | string;
  waterInterval: number;
  lastFertilized?: Date | string | null;
  fertilizerInterval?: number | null;
  lastBug?: Date | string | null;
  bugInterval?: number | null;
  lastFungus?: Date | string | null;
  fungusInterval?: number | null;
}

export function isWaterDue(plant: PlantCareSchedule, now: Date = new Date()): boolean {
  const days = getDaysLeft(plant.lastWatered, plant.waterInterval, now);
  return days !== null && days <= 0;
}

export function isPlantDue(plant: PlantCareSchedule, now: Date = new Date()): boolean {
  const checks = [
    getDaysLeft(plant.lastWatered, plant.waterInterval, now),
    getDaysLeft(plant.lastFertilized, plant.fertilizerInterval, now),
    getDaysLeft(plant.lastBug, plant.bugInterval, now),
    getDaysLeft(plant.lastFungus, plant.fungusInterval, now),
  ];
  return checks.some((days) => days !== null && days <= 0);
}

export function getMinDaysLeft(plant: PlantCareSchedule, now: Date = new Date()): number {
  const checks = [
    getDaysLeft(plant.lastWatered, plant.waterInterval, now),
    getDaysLeft(plant.lastFertilized, plant.fertilizerInterval, now),
    getDaysLeft(plant.lastBug, plant.bugInterval, now),
    getDaysLeft(plant.lastFungus, plant.fungusInterval, now),
  ].filter((days): days is number => days !== null);
  return checks.length > 0 ? Math.min(...checks) : Number.POSITIVE_INFINITY;
}
