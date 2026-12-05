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
  interval: number | null | undefined
): number | null {
  if (!interval || !last) return null;
  const due = addDays(new Date(last), interval);
  const now = new Date();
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
