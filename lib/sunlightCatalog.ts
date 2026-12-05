import { cropsData } from "./crops";
import { getHouseplantById, houseplantsData, normalizeQuery } from "./houseplants";
import {
  buildSunlightResolution,
  classifyLuxRange,
  classifySunlightText,
  normalizeCanonicalSunlightTier,
  parseSunlightLuxRange,
  PlantSunlightInput,
  SunlightResolution,
} from "./sunlight";

function matchCatalogByNames(plant: PlantSunlightInput): SunlightResolution | null {
  const candidates = [plant.scientificName, plant.name, plant.alias]
    .map((val) => (val ? normalizeQuery(val) : ""))
    .filter((val) => val.length > 0);

  if (candidates.length === 0) return null;

  for (const hp of houseplantsData) {
    const sciNorm = normalizeQuery(hp.scientificName);
    const deNorm = normalizeQuery(hp.name.de);
    const enNorm = normalizeQuery(hp.name.en);
    const synsNorm = hp.synonyms.map((s) => normalizeQuery(s));

    const isMatch = candidates.some(
      (c) => c === sciNorm || c === deNorm || c === enNorm || synsNorm.includes(c)
    );

    if (isMatch) {
      return buildSunlightResolution(hp.sunlight, "catalog_match", {
        min: hp.min_light_lux,
        max: hp.max_light_lux,
      });
    }
  }

  for (const crop of cropsData) {
    const deNorm = normalizeQuery(crop.name.de);
    const enNorm = normalizeQuery(crop.name.en);

    if (candidates.some((c) => c === deNorm || c === enNorm)) {
      return buildSunlightResolution(crop.sunlight, "catalog_match");
    }
  }

  return null;
}

export function resolvePlantSunlight(plant: PlantSunlightInput): SunlightResolution {
  // 1. Explicit canonical enum in sunlightInfo always wins (manual user override)
  const canonical = normalizeCanonicalSunlightTier(plant.sunlightInfo);
  if (canonical) {
    return buildSunlightResolution(canonical, "enum");
  }

  // 2. Structured catalog lookup via apiId
  if (plant.apiId) {
    if (plant.apiId.startsWith("houseplant_")) {
      const hp = getHouseplantById(plant.apiId);
      if (hp) {
        return buildSunlightResolution(hp.sunlight, "catalog_id", {
          min: hp.min_light_lux,
          max: hp.max_light_lux,
        });
      }
    }

    if (plant.apiId.startsWith("crop_")) {
      const targetId = plant.apiId === "crop_bean" ? "crop_bush_bean" : plant.apiId;
      const crop = cropsData.find((c) => c.id === targetId);
      if (crop) {
        return buildSunlightResolution(crop.sunlight, "catalog_id");
      }
    }
  }

  // 3. Open Plantbook Lux string in sunlightInfo
  const lux = parseSunlightLuxRange(plant.sunlightInfo);
  if (lux) {
    return buildSunlightResolution(classifyLuxRange(lux), "lux", lux);
  }

  // 4. Negation-safe DE/EN text parser
  const textTier = classifySunlightText(plant.sunlightInfo);
  if (textTier) {
    return buildSunlightResolution(textTier, "text");
  }

  // 5. Catalog match fallback via scientificName, name, or alias
  const matched = matchCatalogByNames(plant);
  if (matched) {
    return matched;
  }

  // 6. Neutral center fallback
  return buildSunlightResolution("unknown", "fallback");
}
