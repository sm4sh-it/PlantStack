let cachedToken: string | null = null;
let tokenExpiry: number = 0;

export async function getAccessToken(): Promise<string | null> {
  // If we have a valid token (with 5 min buffer), return it
  if (cachedToken && Date.now() < tokenExpiry - 300000) {
    return cachedToken;
  }

  const rawClientId = process.env.OPENPLANTBOOK_CLIENT_ID;
  const rawClientSecret = process.env.OPENPLANTBOOK_CLIENT_SECRET;

  if (!rawClientId || !rawClientSecret) {
    return null;
  }

  // Strip possible quotes if defined in .env as "value"
  const clientId = rawClientId.replace(/^["']|["']$/g, "").trim();
  const clientSecret = rawClientSecret.replace(/^["']|["']$/g, "").trim();

  if (!clientId || !clientSecret) {
    return null;
  }

  try {
    const params = new URLSearchParams();
    params.append("grant_type", "client_credentials");
    params.append("client_id", clientId);
    params.append("client_secret", clientSecret);

    const res = await fetch("https://open.plantbook.io/api/v1/token/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
      signal: AbortSignal.timeout(3500),
    });

    if (!res.ok) {
      console.warn("Open Plantbook token request returned non-OK:", res.status);
      return null;
    }

    const data = await res.json();
    cachedToken = data.access_token || null;
    const expiresIn = data.expires_in || 86400;
    tokenExpiry = Date.now() + expiresIn * 1000;

    return cachedToken;
  } catch (error) {
    console.warn("Notice: Open Plantbook token unreachable (offline or invalid credentials):", error instanceof Error ? error.message : error);
    return null;
  }
}

export async function searchPlants(alias: string) {
  const token = await getAccessToken();
  if (!token) return { results: [] };

  try {
    const res = await fetch(
      `https://open.plantbook.io/api/v1/plant/search?alias=${encodeURIComponent(alias)}&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        signal: AbortSignal.timeout(3500),
      }
    );

    if (!res.ok) return { results: [] };
    return res.json();
  } catch (err) {
    console.warn("Notice: Open Plantbook search request timed out or failed:", err instanceof Error ? err.message : err);
    return { results: [] };
  }
}

export async function getPlantDetails(pid: string) {
  const token = await getAccessToken();
  if (!token) throw new Error("No access token");

  const res = await fetch(
    `https://open.plantbook.io/api/v1/plant/detail/${encodeURIComponent(pid)}/`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(3500),
    }
  );

  if (!res.ok) throw new Error("Details fetch failed");
  return res.json();
}

export type OpenPlantbookDetail = Record<string, unknown>;

function toPositiveNumber(val: unknown): number | null {
  const n = Number(val);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/**
 * Maps OpenPlantbook's survival-ceiling Lux bands to PlantStack sunlight tiers.
 */
export function deriveOpenPlantbookSunlightTier(
  raw: OpenPlantbookDetail
): "shade" | "partial_shade" | "bright_indirect" | "full_sun" {
  const minLux = toPositiveNumber(raw.min_light_lux) ?? 0;
  const maxLux = toPositiveNumber(raw.max_light_lux) ?? 0;

  if (minLux <= 0 && maxLux <= 0) return "bright_indirect";
  if (maxLux > 0 && maxLux <= 2500 && minLux <= 400) return "shade";
  if (
    (maxLux > 0 && maxLux <= 12000 && minLux < 900) ||
    (minLux > 0 && minLux <= 500 && maxLux <= 18000)
  ) {
    return "partial_shade";
  }
  if ((minLux >= 2800 && maxLux >= 50000) || minLux >= 5000 || maxLux >= 60000) {
    return "full_sun";
  }
  return "bright_indirect";
}

/**
 * Estimates a practical watering interval from OpenPlantbook sensor bounds
 * instead of collapsing all 15-40% soil moisture species onto 7 days.
 */
export function deriveOpenPlantbookWaterDays(
  raw: OpenPlantbookDetail,
  sunlightTier = deriveOpenPlantbookSunlightTier(raw)
): number {
  const minSoil = toPositiveNumber(raw.min_soil_moist);
  const maxSoil = toPositiveNumber(raw.max_soil_moist);
  if (minSoil == null && maxSoil == null) return 7;

  const lo = minSoil ?? 15;
  const hi = maxSoil ?? 60;
  const mid = (lo + hi) / 2;
  const minHumid = toPositiveNumber(raw.min_env_humid) ?? 30;
  const minLux = toPositiveNumber(raw.min_light_lux) ?? 1500;
  const maxEc = toPositiveNumber(raw.max_soil_ec) ?? 1500;
  const minEc = toPositiveNumber(raw.min_soil_ec) ?? 300;
  const cat = String(raw.category || "").toLowerCase();

  if (lo <= 12 || (hi <= 50 && lo <= 15)) {
    return cat.includes("cact") || (lo <= 8 && minEc <= 200 && minLux >= 2500) ? 21 : 14;
  }
  if (lo >= 35 || hi >= 75 || mid >= 52) return 4;
  if (cat.includes("orchid")) return 7;
  if (lo >= 25) return 5;
  if (hi >= 65 || minHumid >= 40 || sunlightTier === "shade" || sunlightTier === "partial_shade") {
    return 5;
  }
  if (lo >= 20) return 6;
  if (minLux >= 2500 && minHumid <= 30 && maxEc >= 1500) return 9;
  return 7;
}

/**
 * Estimates fertilizer cadence from OpenPlantbook soil EC ceilings and water rhythm.
 */
export function deriveOpenPlantbookFertilizerDays(
  raw: OpenPlantbookDetail,
  waterDays: number
): number {
  const minEc = toPositiveNumber(raw.min_soil_ec) ?? 300;
  const maxEc = toPositiveNumber(raw.max_soil_ec);

  if (waterDays >= 18 || (maxEc != null && maxEc <= 1000 && minEc <= 200)) return 45;
  if (maxEc != null && maxEc <= 1200) return waterDays >= 12 ? 35 : 28;
  if ((maxEc != null && maxEc <= 1600) || waterDays >= 10) return 21;
  return 14;
}

const OPB_SUNLIGHT_TEXT: Record<
  "shade" | "partial_shade" | "bright_indirect" | "full_sun",
  { de: string; en: string }
> = {
  full_sun: {
    de: "Sonnig bis sehr hell (mehrere Stunden direktes Licht verträglich; vor extremer Mittagshitze ggf. schützen).",
    en: "Bright to full sun (tolerates several hours of direct sunlight; shield from extreme midday glare if needed).",
  },
  bright_indirect: {
    de: "Hell, indirektes Licht ohne grelle Mittagssonne (z. B. Ost- oder Westfenster).",
    en: "Bright indirect light without harsh midday sun (e.g. east or west-facing window).",
  },
  partial_shade: {
    de: "Halbschattig bis sanftes, indirektes Licht – direkte Sonne meiden.",
    en: "Partial shade to soft indirect light — avoid direct sunlight.",
  },
  shade: {
    de: "Schattig bis absonnig – kommt auch an dunkleren Standorten ohne direkte Sonne zurecht.",
    en: "Shady to low light — thrives away from direct sunlight.",
  },
};

function getOpenPlantbookWateringText(waterDays: number, lang: "de" | "en"): string {
  if (waterDays >= 18) {
    return lang === "de"
      ? "Sehr sparsam gießen: Substrat zwischen den Wassergaben vollständig durchtrocknen lassen, Staunässe strikt meiden."
      : "Water very sparingly: allow potting mix to dry completely between waterings and avoid soggy roots.";
  }
  if (waterDays >= 12) {
    return lang === "de"
      ? "Sparsam gießen: Substrat vor dem nächsten Gießen nahezu komplett abtrocknen lassen."
      : "Water sparingly: let soil dry almost completely between waterings.";
  }
  if (waterDays >= 9) {
    return lang === "de"
      ? "Mäßig gießen: Obere Erdschicht gut antrocknen lassen; Staunässe vermeiden."
      : "Water moderately: allow the top layer of soil to dry well between waterings without waterlogging.";
  }
  if (waterDays <= 5) {
    return lang === "de"
      ? "Regelmäßig gießen: Gleichmäßig leicht feucht halten, ohne dass die Wurzeln im Wasser stehen."
      : "Water regularly: keep substrate evenly lightly moist without leaving roots in standing water.";
  }
  return lang === "de"
    ? "Mäßig gießen: Obere 2–3 cm der Erde vor dem nächsten Gießen leicht antrocknen lassen."
    : "Water moderately: let the top 2–3 cm of soil dry lightly before watering again.";
}

/**
 * Enriches raw OpenPlantbook detail payloads with derived care intervals and localized guidance.
 */
export function enrichOpenPlantbookDetail(
  raw: OpenPlantbookDetail,
  lang: "en" | "de" = "de"
): OpenPlantbookDetail {
  const l: "de" | "en" = lang === "en" ? "en" : "de";
  const sunlightTier = deriveOpenPlantbookSunlightTier(raw);
  const waterDays =
    toPositiveNumber(raw.watering_interval_days) ?? deriveOpenPlantbookWaterDays(raw, sunlightTier);
  const fertDays =
    toPositiveNumber(raw.fertilizer_interval_days) ??
    deriveOpenPlantbookFertilizerDays(raw, waterDays);

  return {
    ...raw,
    source: "openplantbook",
    origin: raw.origin || raw.Origin || "",
    sunlight: raw.sunlight || sunlightTier,
    watering_interval_days: waterDays,
    fertilizer_interval_days: fertDays,
    sunlight_text: raw.sunlight_text || OPB_SUNLIGHT_TEXT[sunlightTier][l],
    watering_text: raw.watering_text || getOpenPlantbookWateringText(waterDays, l),
  };
}
