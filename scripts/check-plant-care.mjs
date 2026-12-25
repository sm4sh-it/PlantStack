import assert from "node:assert/strict";
import {
  getDaysLeft,
  getMinDaysLeft,
  isPlantDue,
  isWaterDue,
  parseOptionalBoundedInt,
  parsePlantClimateFields,
} from "../lib/plantCare.ts";

assert.equal(parseOptionalBoundedInt(undefined, -30, 60), undefined);
assert.equal(parseOptionalBoundedInt(null, -30, 60), null);
assert.equal(parseOptionalBoundedInt("", -30, 60), null);
assert.equal(parseOptionalBoundedInt("0", -30, 60), 0);
assert.equal(parseOptionalBoundedInt("18,6", -30, 60), 19);
assert.equal(parseOptionalBoundedInt(150, 0, 100), 100);
assert.equal(parseOptionalBoundedInt(-50, -30, 60), -30);

const swapped = parsePlantClimateFields({ minTemp: "28", maxTemp: "16", minHumidity: "55" });
assert.deepEqual(swapped, { minTemp: 16, maxTemp: 28, minHumidity: 55 });

const zeroTemp = parsePlantClimateFields({ minTemp: "0", maxTemp: "10", minHumidity: "" });
assert.deepEqual(zeroTemp, { minTemp: 0, maxTemp: 10, minHumidity: null });

// Same calendar day before last watering timestamp (reproduces status API vs. card bug)
const now = new Date(2026, 11, 25, 12, 15, 0);
const dueTodayLaterTime = { lastWatered: new Date(2026, 11, 17, 13, 27, 46), waterInterval: 8 };
assert.equal(getDaysLeft(dueTodayLaterTime.lastWatered, dueTodayLaterTime.waterInterval, now), 0);
assert.equal(isWaterDue(dueTodayLaterTime, now), true);
assert.equal(isPlantDue(dueTodayLaterTime, now), true);

// Due tomorrow
const dueTomorrow = { lastWatered: new Date(2026, 11, 17, 13, 28, 26), waterInterval: 9 };
assert.equal(getDaysLeft(dueTomorrow.lastWatered, dueTomorrow.waterInterval, now), 1);
assert.equal(isWaterDue(dueTomorrow, now), false);
assert.equal(isPlantDue(dueTomorrow, now), false);

// Overdue by 2 days
const overdue = { lastWatered: new Date(2026, 11, 15, 18, 0, 0), waterInterval: 8 };
assert.equal(getDaysLeft(overdue.lastWatered, overdue.waterInterval, now), -2);
assert.equal(isWaterDue(overdue, now), true);
assert.equal(isPlantDue(overdue, now), true);

// Optional routine with null last timestamp must not mark plant as due
const nullOptionalRoutine = {
  lastWatered: new Date(2026, 11, 20, 12, 0, 0),
  waterInterval: 8,
  bugInterval: 14,
  lastBug: null,
};
assert.equal(isPlantDue(nullOptionalRoutine, now), false);
assert.equal(getMinDaysLeft(nullOptionalRoutine, now), 3);

// Only fertilizer due today (even with a later timestamp)
const onlyFertDueToday = {
  lastWatered: new Date(2026, 11, 20, 12, 0, 0),
  waterInterval: 8,
  fertilizerInterval: 14,
  lastFertilized: new Date(2026, 11, 11, 20, 0, 0),
};
assert.equal(isWaterDue(onlyFertDueToday, now), false);
assert.equal(isPlantDue(onlyFertDueToday, now), true);
assert.equal(getMinDaysLeft(onlyFertDueToday, now), 0);

console.log("plantCare self-check passed");
