import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const repoRoot = path.resolve(import.meta.dirname, "..");
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "plantstack-verify-"));

try {
  const tscBin = path.join(repoRoot, "node_modules", ".bin", "tsc");
  execFileSync(
    tscBin,
    [
      "--target",
      "es2020",
      "--module",
      "commonjs",
      "--moduleResolution",
      "node",
      "--esModuleInterop",
      "--skipLibCheck",
      "--outDir",
      tmpDir,
      path.join(repoRoot, "lib", "sunlightCatalog.ts"),
    ],
    { cwd: repoRoot, stdio: "pipe" }
  );

  const sunlight = require(path.join(tmpDir, "sunlight.js"));
  const sunlightCatalog = require(path.join(tmpDir, "sunlightCatalog.js"));
  const { houseplantsData } = require(path.join(tmpDir, "houseplants.js"));
  const { cropsData } = require(path.join(tmpDir, "crops.js"));

  const {
    resolvePlantSunlightTextOnly,
    getWaterAxisY,
    getPlantMatrixCoordinates,
  } = sunlight;
  const { resolvePlantSunlight } = sunlightCatalog;

  // 1. All 86 houseplants via apiId
  assert.equal(houseplantsData.length, 86, "Expected 86 houseplants");
  const byIdResolutions = new Map();

  for (const hp of houseplantsData) {
    const res = resolvePlantSunlight({
      id: hp.id,
      apiId: hp.id,
      name: hp.name.de,
      scientificName: hp.scientificName,
      sunlightInfo: hp.sunlight_text.de,
    });
    assert.equal(res.tier, hp.sunlight, `apiId tier mismatch for ${hp.id}`);
    assert.equal(res.source, "catalog_id", `Expected catalog_id for ${hp.id}`);

    if (hp.sunlight === "shade" || hp.sunlight === "partial_shade") {
      assert.ok(res.x < 2, `Expected x < 2 for ${hp.id}, got ${res.x}`);
      assert.equal(res.isShade, true, `Expected isShade=true for ${hp.id}`);
    } else {
      assert.ok(res.x > 2, `Expected x > 2 for ${hp.id}, got ${res.x}`);
      assert.equal(res.isShade, false, `Expected isShade=false for ${hp.id}`);
    }
    byIdResolutions.set(hp.id, res);
  }

  // Lux ordering within same tier
  const echinocactus = byIdResolutions.get("houseplant_echinocactus_grusonii");
  const beaucarnea = byIdResolutions.get("houseplant_beaucarnea_recurvata");
  assert.ok(
    echinocactus.x > beaucarnea.x,
    `Expected echinocactus (${echinocactus.x}) > beaucarnea (${beaucarnea.x})`
  );

  const thai = byIdResolutions.get("houseplant_monstera_thai_constellation");
  const deliciosa = byIdResolutions.get("houseplant_monstera_deliciosa");
  assert.ok(
    thai.x > deliciosa.x,
    `Expected thai constellation (${thai.x}) > monstera deliciosa (${deliciosa.x})`
  );

  // 2. All 172 DE & EN houseplant prose texts WITHOUT apiId
  const mismatches = [];
  for (const hp of houseplantsData) {
    for (const lang of ["de", "en"]) {
      const res = resolvePlantSunlightTextOnly(hp.sunlight_text[lang]);
      if (res.tier !== hp.sunlight) {
        mismatches.push({
          id: hp.id,
          lang,
          expected: hp.sunlight,
          actual: res.tier,
          text: hp.sunlight_text[lang],
        });
      }
      if (hp.sunlight === "full_sun") {
        assert.equal(
          res.tier,
          "full_sun",
          `full_sun plant ${hp.id} (${lang}) misclassified as ${res.tier}: ${hp.sunlight_text[lang]}`
        );
      } else {
        assert.notEqual(
          res.tier,
          "full_sun",
          `Non-full_sun plant ${hp.id} (${hp.sunlight}, ${lang}) falsely classified as full_sun: ${hp.sunlight_text[lang]}`
        );
      }
    }
  }
  if (mismatches.length > 0) {
    console.log("Prose-only tier mismatches (excluding full_sun checks):", mismatches);
  }
  console.log(
    `Prose-only accuracy across ${houseplantsData.length * 2} texts: ${
      houseplantsData.length * 2 - mismatches.length
    }/${houseplantsData.length * 2}`
  );

  // 3. All 79 crops via apiId + legacy crop_bean alias
  assert.equal(cropsData.length, 79, "Expected 79 crops");
  for (const crop of cropsData) {
    const res = resolvePlantSunlight({
      id: crop.id,
      apiId: crop.id,
      name: crop.name.de,
      sunlightInfo: crop.sunlight,
    });
    assert.equal(res.tier, crop.sunlight, `Crop tier mismatch for ${crop.id}`);
  }
  const beanRes = resolvePlantSunlight({
    id: "test_bean",
    apiId: "crop_bean",
    name: "Buschbohne",
    sunlightInfo: "Buschbohne",
  });
  assert.equal(beanRes.tier, "full_sun");
  assert.equal(beanRes.source, "catalog_id");

  // 4. Explicit enum override beats apiId
  const overridden = resolvePlantSunlight({
    id: "strelitzia_override",
    apiId: "houseplant_strelitzia_nicolai",
    sunlightInfo: "partial_shade",
    name: "Baum-Strelitzie",
  });
  assert.equal(overridden.tier, "partial_shade");
  assert.equal(overridden.source, "enum");
  assert.ok(overridden.x < 2, `Expected x < 2 on override, got ${overridden.x}`);

  // 5. Open Plantbook Lux strings
  const opbFullSun = resolvePlantSunlight({
    sunlightInfo: "3000 - 25000 Lux | Temperatur: 15 - 30 °C",
  });
  assert.equal(opbFullSun.tier, "full_sun");
  assert.equal(opbFullSun.source, "lux");

  const opbBright = resolvePlantSunlight({
    sunlightInfo: "1500 - 8000 Lux | Temperatur: 15 - 30 °C",
  });
  assert.equal(opbBright.tier, "bright_indirect");
  assert.equal(opbBright.source, "lux");

  const opbPartial = resolvePlantSunlight({
    sunlightInfo: "500 - 2000 Lux | Temperatur: 15 - 30 °C",
  });
  assert.equal(opbPartial.tier, "partial_shade");
  assert.equal(opbPartial.source, "lux");

  const opbZero = resolvePlantSunlight({
    sunlightInfo: "0 - 0 Lux | Temperatur: 15 - 30 °C",
  });
  assert.notEqual(opbZero.source, "lux");

  // 6. Quadrant checks
  const strelitziaCatalog = resolvePlantSunlight({ apiId: "houseplant_strelitzia_nicolai" });
  const strelitziaCoord7d = getPlantMatrixCoordinates(
    "strelitzia_7d",
    strelitziaCatalog.x,
    getWaterAxisY(7)
  );
  const strelitziaCoord4d = getPlantMatrixCoordinates(
    "strelitzia_4d",
    strelitziaCatalog.x,
    getWaterAxisY(4)
  );
  assert.ok(strelitziaCoord7d.x > 3.1 && strelitziaCoord7d.y > 18);
  assert.ok(strelitziaCoord4d.x > 3.1 && strelitziaCoord4d.y > 18);

  const strelitziaReg = resolvePlantSunlight({ apiId: "houseplant_strelitzia_reginae" });
  const strelitziaRegCoord = getPlantMatrixCoordinates(
    "strelitzia_reg",
    strelitziaReg.x,
    getWaterAxisY(7)
  );
  assert.ok(strelitziaRegCoord.x > 3.1 && strelitziaRegCoord.y > 18);

  const aloe = resolvePlantSunlight({ apiId: "houseplant_aloe_vera" });
  const aloeCoord = getPlantMatrixCoordinates("aloe", aloe.x, getWaterAxisY(14));
  assert.ok(aloeCoord.x > 3.1 && aloeCoord.y < 13, `Aloe should be bottom-right: ${JSON.stringify(aloeCoord)}`);

  const cactus = resolvePlantSunlight({ apiId: "houseplant_echinocactus_grusonii" });
  const cactusCoord = getPlantMatrixCoordinates("cactus", cactus.x, getWaterAxisY(21));
  assert.ok(cactusCoord.x > 3.1 && cactusCoord.y < 13, `Cactus should be bottom-right: ${JSON.stringify(cactusCoord)}`);

  const calathea = resolvePlantSunlight({ apiId: "houseplant_calathea_orbifolia" });
  const calatheaCoord = getPlantMatrixCoordinates("calathea", calathea.x, getWaterAxisY(5));
  assert.ok(calatheaCoord.x < 1.8 && calatheaCoord.y > 20, `Calathea should be top-left: ${JSON.stringify(calatheaCoord)}`);

  const aspidistra = resolvePlantSunlight({ apiId: "houseplant_aspidistra_elatior" });
  const aspidistraCoord = getPlantMatrixCoordinates("aspidistra", aspidistra.x, getWaterAxisY(12));
  assert.ok(aspidistraCoord.x < 0.9 && aspidistraCoord.y < 14.5, `Aspidistra should be bottom-left: ${JSON.stringify(aspidistraCoord)}`);

  // 7. Deterministic jitter & clamping
  for (const id of ["p-1", "p-2", "p-3", "p-strelitzia", "p-shade"]) {
    for (const bx of [0.45, 1.35, 2.0, 2.5, 3.6]) {
      for (const by of [2.0, 11.3, 15.0, 19.9, 28.2]) {
        const c1 = getPlantMatrixCoordinates(id, bx, by);
        const c2 = getPlantMatrixCoordinates(id, bx, by);
        assert.deepEqual(c1, c2, "Jitter must be deterministic");
        assert.ok(c1.x >= 0.38 && c1.x <= 3.62);
        assert.ok(c1.y >= 1.5 && c1.y <= 28.5);
        if (bx < 2) assert.ok(c1.x < 2);
        if (bx > 2) assert.ok(c1.x > 2);
        if (by > 15) assert.ok(c1.y > 15);
        if (by < 15) assert.ok(c1.y < 15);
      }
    }
  }

  // 8. Gothic Garden isShade checks
  assert.equal(resolvePlantSunlight({ sunlightInfo: "Halbschattig bis absonnig" }).isShade, true);
  assert.equal(resolvePlantSunlight({ sunlightInfo: "Schatten" }).isShade, true);
  assert.equal(resolvePlantSunlight({ apiId: "houseplant_calathea_orbifolia" }).isShade, true);
  assert.equal(resolvePlantSunlight({ apiId: "houseplant_aspidistra_elatior" }).isShade, true);
  assert.equal(resolvePlantSunlight({ apiId: "houseplant_strelitzia_nicolai" }).isShade, false);
  assert.equal(resolvePlantSunlight({ apiId: "houseplant_monstera_deliciosa" }).isShade, false);

  // 9. Local SQLite DB verification (read-only)
  const dbPath = path.join(repoRoot, "data", "database.db");
  if (fs.existsSync(dbPath)) {
    const { PrismaClient } = require("@prisma/client");
    const prisma = new PrismaClient();
    try {
      const dbPlants = await prisma.plant.findMany({
        where: { isArchived: false },
        select: {
          id: true,
          name: true,
          alias: true,
          scientificName: true,
          apiId: true,
          sunlightInfo: true,
          waterInterval: true,
        },
      });

      const resolvedDb = new Map();
      console.log("\nLocal DB matrix resolution:");
      for (const p of dbPlants) {
        const sun = resolvePlantSunlight(p);
        const coord = getPlantMatrixCoordinates(
          p.id,
          sun.x,
          getWaterAxisY(p.waterInterval)
        );
        resolvedDb.set(p.name, { sun, coord });
        console.log(
          `  ${p.name} (${p.waterInterval}d): tier=${sun.tier} source=${sun.source} x=${coord.x} y=${coord.y}`
        );
      }

      if (resolvedDb.has("Baum-Strelitzie")) {
        const { coord } = resolvedDb.get("Baum-Strelitzie");
        assert.ok(coord.x > 3.1 && coord.y > 20, "Baum-Strelitzie must be top-right");
      }
      if (resolvedDb.has("Calathea Orbifolia")) {
        const { coord } = resolvedDb.get("Calathea Orbifolia");
        assert.ok(coord.x < 1.8 && coord.y > 20, "Calathea Orbifolia must be top-left");
      }
      if (resolvedDb.has("Bogenhanf")) {
        const { coord } = resolvedDb.get("Bogenhanf");
        assert.ok(coord.y < 6, "Bogenhanf must be bottom");
      }
      if (resolvedDb.has("Monstera Deliciosa")) {
        const { coord } = resolvedDb.get("Monstera Deliciosa");
        assert.ok(coord.x > 2.1 && coord.y > 15, "Monstera Deliciosa must be upper-right");
      }
      if (resolvedDb.has("Geigenfeige")) {
        const { coord } = resolvedDb.get("Geigenfeige");
        assert.ok(coord.x > 2.1 && coord.y > 15, "Geigenfeige must be upper-right");
      }
    } finally {
      await prisma.$disconnect();
    }
  }

  console.log("\nALL SUNLIGHT & COORDINATE ASSERTIONS PASSED");
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
