import assert from "node:assert/strict";
import { parseOptionalBoundedInt, parsePlantClimateFields } from "../lib/plantCare.ts";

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

console.log("plantCare self-check passed");
