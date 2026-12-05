export type SunlightTier = "shade" | "partial_shade" | "bright_indirect" | "full_sun";
export type ResolvedSunlightTier = SunlightTier | "unknown";

export const SUNLIGHT_TIERS: readonly SunlightTier[] = [
  "shade",
  "partial_shade",
  "bright_indirect",
  "full_sun",
] as const;

export interface LuxRange {
  min: number;
  max: number;
}

export interface SunlightResolution {
  tier: ResolvedSunlightTier;
  score01: number;
  x: number;
  isShade: boolean;
  source: "enum" | "catalog_id" | "lux" | "text" | "catalog_match" | "fallback";
  luxRange?: LuxRange;
}

export interface PlantSunlightInput {
  id?: string | null;
  apiId?: string | null;
  sunlightInfo?: string | null;
  scientificName?: string | null;
  name?: string | null;
  alias?: string | null;
}

interface TierBand {
  minX: number;
  maxX: number;
  defaultX: number;
  luxLow: number;
  luxHigh: number;
}

const TIER_BANDS: Record<SunlightTier, TierBand> = {
  shade: { minX: 0.45, maxX: 0.85, defaultX: 0.65, luxLow: 200, luxHigh: 4000 },
  partial_shade: { minX: 1.05, maxX: 1.65, defaultX: 1.35, luxLow: 800, luxHigh: 6000 },
  bright_indirect: { minX: 2.2, maxX: 2.85, defaultX: 2.5, luxLow: 1500, luxHigh: 12000 },
  full_sun: { minX: 3.15, maxX: 3.6, defaultX: 3.4, luxLow: 3000, luxHigh: 35000 },
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function normalizeCanonicalSunlightTier(
  value: string | null | undefined
): SunlightTier | null {
  if (!value) return null;
  const norm = value.trim().toLowerCase();
  return (SUNLIGHT_TIERS as readonly string[]).includes(norm)
    ? (norm as SunlightTier)
    : null;
}

export function isCanonicalSunlightTier(
  value: string | null | undefined
): value is SunlightTier {
  return normalizeCanonicalSunlightTier(value) !== null;
}

export function buildSunlightResolution(
  tier: ResolvedSunlightTier,
  source: SunlightResolution["source"],
  luxRange?: LuxRange
): SunlightResolution {
  if (tier === "unknown") {
    return {
      tier: "unknown",
      score01: 0.5,
      x: 2.0,
      isShade: false,
      source,
    };
  }

  const band = TIER_BANDS[tier];
  const hasValidLux = Boolean(luxRange && (luxRange.min > 0 || luxRange.max > 0));
  let x = band.defaultX;

  if (hasValidLux && luxRange) {
    const midLux =
      luxRange.min > 0 && luxRange.max > 0
        ? Math.sqrt(luxRange.min * luxRange.max)
        : luxRange.max || luxRange.min;

    if (midLux > 0) {
      const logSpan = Math.log10(band.luxHigh) - Math.log10(band.luxLow);
      const t =
        logSpan > 0
          ? clamp((Math.log10(midLux) - Math.log10(band.luxLow)) / logSpan, 0, 1)
          : 0.5;
      x = band.minX + t * (band.maxX - band.minX);
    }
  }

  const score01 = clamp((x - 0.4) / 3.2, 0.05, 1.0);

  return {
    tier,
    score01: round2(score01),
    x: round2(x),
    isShade: tier === "shade" || tier === "partial_shade",
    source,
    ...(hasValidLux && luxRange ? { luxRange } : {}),
  };
}

function normalizeLuxNumberString(raw: string): number {
  const cleaned = raw.replace(/(?<=\d)[.,](?=\d{3}\b)/g, "");
  const parsed = Number.parseInt(cleaned, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function parseSunlightLuxRange(
  text: string | null | undefined
): LuxRange | null {
  if (!text) return null;

  const rangeMatch = text.match(
    /(\d[\d.,]*)\s*(?:-|–|—|to|bis)\s*(\d[\d.,]*)\s*lux\b/i
  );
  if (rangeMatch) {
    const a = normalizeLuxNumberString(rangeMatch[1]);
    const b = normalizeLuxNumberString(rangeMatch[2]);
    if (a <= 0 && b <= 0) return null;
    const min = Math.min(a, b);
    const max = Math.max(a, b);
    return { min, max };
  }

  const singleMatch = text.match(
    /(?:>|>=|ab|over|min\.?)?\s*(\d[\d.,]*)\s*lux\b/i
  );
  if (singleMatch) {
    const val = normalizeLuxNumberString(singleMatch[1]);
    if (val <= 0) return null;
    return { min: val, max: val };
  }

  return null;
}

export function classifyLuxRange(lux: LuxRange): SunlightTier {
  const mid =
    lux.min > 0 && lux.max > 0
      ? Math.sqrt(lux.min * lux.max)
      : lux.max || lux.min;

  if (mid >= 6500 || (lux.max >= 18000 && lux.min >= 2000)) return "full_sun";
  if (mid >= 2600) return "bright_indirect";
  if (mid >= 900) return "partial_shade";
  return "shade";
}

function stripNegatedAndHarmlessSunPhrases(raw: string): string {
  return (
    raw
      // German negative / warning clauses about direct sun or deep shade
      .replace(
        /(?:keine|ohne(?:\s+jede)?|nie|niemals|nicht\s+in\s+(?:die\s+)?(?:direkte|pralle)|verträgt\s+keine|empfindlich\s+gegen(?:über)?|schützen\s+vor|(?:ver)?meiden(?:\s+sie)?|außer)[^.;,]*?(?:sonne|sonneneinstrahlung|mittagssonne|nachmittagssonne|direktes?\s+licht)/gi,
        " "
      )
      .replace(
        /[^.;,]*\bvor\b[^.;,]*?(?:sonne|sonneneinstrahlung|mittagssonne|nachmittagssonne)[^.;,]*?\bschützen\b[^.;,]*/gi,
        " "
      )
      .replace(
        /(?:keine|ohne|meiden|vermeiden)[^.;,]*?\b(?:tief)?schatten\b[^.;,]*/gi,
        " "
      )
      .replace(
        /(?:direkte|pralle|grelle|heiße|sengende)\s+(?:mittags|nachmittags)?sonne(?:neinstrahlung)?[^.;,]*(?:verbrennt|verbrennen|schadet|bleicht|lässt[^.;,]*vergilben|meiden|vermeiden)/gi,
        " "
      )
      .replace(
        /[^.;,]*\b(?:bei|durch|in)\s+(?:direkter?|praller|greller)\s+sonne[^.;,]*/gi,
        " "
      )
      .replace(
        /[^.;,]*\bsonne\b[^.;,]*\b(?:verbrennt|verbrennen|vergilben|bleicht)\b[^.;,]*/gi,
        " "
      )
      .replace(
        /[^.;,]*\b(?:verbrennt|verbrennen|vergilben|bleicht)\b[^.;,]*\b(?:sonne|sonneneinstrahlung)\b[^.;,]*/gi,
        " "
      )
      // English negative / warning clauses about direct sun or deep shade
      .replace(
        /(?:avoid|no|never|without|zero|protect[^.;,]*?\bfrom|sensitive\s+to|not\s+in)[^.;,]*?(?:direct|harsh|midday|afternoon|scorching)?\s*(?:hot\s+)?(?:sun|sunlight|rays)/gi,
        " "
      )
      .replace(
        /(?:avoid|no|never|without)[^.;,]*?\b(?:deep\s+)?shade\b[^.;,]*/gi,
        " "
      )
      .replace(
        /(?:direct|harsh|midday|afternoon|scorching)\s+(?:sun|sunlight|rays)[^.;,]*(?:burns?|scorch(?:es)?|yellows?|bleach(?:es)?|fades?|damages?)/gi,
        " "
      )
      .replace(
        /[^.;,]*\b(?:burns?|burn|scorch(?:es)?|yellows?|bleach(?:es)?|fades?|damages?)\b[^.;,]*\b(?:direct|harsh|midday|afternoon|scorching)?\s*(?:sun|sunlight|rays)\b[^.;,]*/gi,
        " "
      )
      .replace(
        /[^.;,]*\b(?:in|from)\s+(?:direct|harsh)\s+(?:sun|sunlight|rays)[^.;,]*(?:burns?|scorch(?:es)?)/gi,
        " "
      )
      // Mild morning/evening sun or shaded/filtered south window does not mean full sun
      .replace(
        /(?:etwas\s+sanfte|sanfte|leichte)?\s*(?:morgen-|morgen\s+und\s+abend|abend)sonne(?:\s+wird\s+(?:toleriert|vertragen))?/gi,
        " "
      )
      .replace(
        /(?:gentle|soft)\s+(?:morning|evening)(?:\/|\s+or\s+|\s+and\s+)?(?:evening\s+)?sun(?:light)?/gi,
        " "
      )
      .replace(/(?:schattiert(?:es|en)?|gefiltert(?:es|en)?)\s+(?:am\s+)?südfenster/gi, " ")
      .replace(/filtered\s+(?:south|west)\s+window/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

export function classifySunlightText(
  text: string | null | undefined
): SunlightTier | null {
  if (!text) return null;
  const raw = text.trim().toLowerCase();
  if (!raw) return null;

  const canonical = normalizeCanonicalSunlightTier(raw);
  if (canonical) return canonical;

  const cleaned = stripNegatedAndHarmlessSunPhrases(raw);
  const leadingClause = cleaned.split(/[.;!]/)[0].trim();

  // 1. Deep shade
  if (
    /\btiefschatten\b|\bdeep\s+shade\b|\bschatten\s+bis\s+halbschatt|\bschattenkünstler\b|\bvollschatten\b|\bdark\s+corners?\b/.test(
      cleaned
    ) ||
    /^(?:schatten|schattig|shade|low\s+light|dunkel)\.?$/.test(cleaned)
  ) {
    return "shade";
  }

  // 1b. Wide adaptability spans (full sun down to shade / bright indirect to full sun with shade tolerance)
  if (
    /\bsonne\s+bis\s+schatten\b|\bfull\s+sun\s+(?:down\s+)?to\s+(?:low\s+light|shade|partial\s+shade)\b/.test(
      cleaned
    ) ||
    ((/\bhell\s+bis\s+vollsonnig\b|\bbright[\s,]+indirect\s+to\s+full\s+sun\b/.test(
      cleaned
    )) &&
      /\b(?:halbschatten|schatten|partial[\s_-]*shade|low\s+light)\b/.test(cleaned))
  ) {
    return "bright_indirect";
  }

  // 2. Full sun (only on positive, non-negated clauses)
  const hasFullSun =
    /\bfull[\s_-]*sun\b|\bvollsonnig|\bvolle\s+sonne\b|\bsehr\s+sonnig\b|\bmaximale?\s+direkte\s+sonne\b|\bmaximal\s+hell\b|\bsonnenanbeter\b|\bsüdbalkon\b/.test(
      cleaned
    ) ||
    /\bdirect\s+sun(?:light)?\b|\bdirect\s+light\b|\bdirekte[rsn]?\s+sonne(?:nlicht|neinstrahlung)?\b/.test(
      cleaned
    ) ||
    /\b(?:mind\.|mehrere\s+stunden|\d+\s*(?:-|–)\s*\d+\s*(?:stunden|hours))\s*(?:direkte\s+)?sonne/.test(
      cleaned
    ) ||
    (/\bsonnig\b/.test(cleaned) && !/\b(?:indirekt|indirect)\b/.test(leadingClause));

  if (hasFullSun) {
    return "full_sun";
  }

  // 3. Partial shade when leading or explicitly dominating the description
  if (
    /^(?:halbschatt(?:en|ig)|absonnig|schattig|schatten|mittelhell|mäßig\s+hell|partial[\s_-]*shade|light\s+shade|low\s+to\s+moderate|low\s+light|medium\s+(?:to\s+low\s+)?indirect\b|tolerates?\s+low\s+light)/.test(
      leadingClause
    ) ||
    /\bhell\s+bis\s+schattig\b|\bschattig\s+bis\s+hell\b|\bbright\s+diffused\s+light\b|\bnordfenster\b|\bschattiges\s+ostfenster\b|\bmedium\s+indirect\s+light\s+to\s+light\s+shade\b/.test(
      cleaned
    )
  ) {
    return "partial_shade";
  }

  // 4. Bright indirect
  if (
    /\bbright[\s_-]*indirect\b|\bbright[\s,]+filtered\b|\bmedium\s+to\s+bright\s+indirect\b|\bindirekt(?:es|er|e)?\s+(?:licht|standort|sonne)\b|\bgefiltertes?\s+licht\b|\bsehr\s+hell|\bviel\s+helles\b|\bhell\s+bis\s+halbschattig\b|\bhell(?:er|es)?\b|\bbright\s+light\b/.test(
      cleaned
    )
  ) {
    return "bright_indirect";
  }

  // 5. Remaining partial shade / shade catch-all
  if (
    /\bhalbschatt(?:en|ig)\b|\babsonnig\b|\bpartial[\s_-]*shade\b|\blight\s+shade\b|\bmittelhell\b|\bmäßig\s+hell\b|\blow\s+light\b|\bschattig\b|\bschatten\b|\bshade\b/.test(
      cleaned
    )
  ) {
    return "partial_shade";
  }

  return null;
}

export function resolvePlantSunlightTextOnly(
  sunlightInfo: string | null | undefined
): SunlightResolution {
  const canonical = normalizeCanonicalSunlightTier(sunlightInfo);
  if (canonical) {
    return buildSunlightResolution(canonical, "enum");
  }

  const lux = parseSunlightLuxRange(sunlightInfo);
  if (lux) {
    return buildSunlightResolution(classifyLuxRange(lux), "lux", lux);
  }

  const textTier = classifySunlightText(sunlightInfo);
  if (textTier) {
    return buildSunlightResolution(textTier, "text");
  }

  return buildSunlightResolution("unknown", "fallback");
}

export function getWaterAxisY(waterInterval: number): number {
  const days = Math.max(1, Number.isFinite(waterInterval) ? waterInterval : 7);

  if (days <= 10.5) {
    return round2(28.2 - ((days - 1) / 9.5) * 13.2);
  }
  if (days <= 21) {
    return round2(15.0 - ((days - 10.5) / 10.5) * 11.0);
  }
  return round2(Math.max(1.8, 4.0 - ((days - 21) / 24) * 2.2));
}

function fnv1aHash(seed: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function getPlantMatrixCoordinates(
  seedKey: string,
  baseX: number,
  baseY: number
): { x: number; y: number } {
  const h1 = fnv1aHash(seedKey || "plant");
  const h2 = fnv1aHash(`${seedKey || "plant"}:y`);

  const uX = ((h1 % 1000) / 999) * 2 - 1;
  const uY = ((h2 % 1000) / 999) * 2 - 1;

  const rawX = baseX + uX * 0.12;
  const rawY = baseY + uY * 0.7;

  let x: number;
  if (baseX < 2) {
    x = clamp(rawX, 0.38, 1.88);
  } else if (baseX > 2) {
    x = clamp(rawX, 2.12, 3.62);
  } else {
    x = clamp(rawX, 1.88, 2.12);
  }

  let y: number;
  if (baseY > 15) {
    y = clamp(rawY, 15.8, 28.5);
  } else if (baseY < 15) {
    y = clamp(rawY, 1.5, 14.2);
  } else {
    y = clamp(rawY, 14.5, 15.5);
  }

  return {
    x: round2(x),
    y: round2(y),
  };
}
