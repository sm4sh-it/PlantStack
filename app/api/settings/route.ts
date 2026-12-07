export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  normalizeSeasonalScope,
  resolveSeasonalConfig,
  snapSeasonalFactor,
} from "@/lib/seasonal";

export async function GET() {
  let config = await prisma.appConfig.findUnique({ where: { id: 1 } });
  if (!config) {
    config = await prisma.appConfig.create({ data: { id: 1 } });
  }
  const [activeCount, archivedCount] = await Promise.all([
    prisma.plant.count({ where: { isArchived: false } }),
    prisma.plant.count({ where: { isArchived: true } }),
  ]);
  const hasPlantHistory = Boolean(
    config.hasEverCreatedPlant || activeCount > 0 || archivedCount > 0
  );
  const resolved = resolveSeasonalConfig(config);
  return NextResponse.json({
    ...config,
    archivedCount,
    hasPlantHistory,
    winterDormancyFactor: resolved.factor,
    winterDormancyScope: resolved.scope,
    winterDormancyPauseFertilizer: resolved.pauseFertilizer,
  });
}

export async function PUT(req: Request) {
  try {
    const data = await req.json();

    // Sanitize and validate inputs
    const validLanguages = ["en", "de"];
    const language =
      data.language && validLanguages.includes(data.language)
        ? data.language
        : undefined;

    const parseCoordinate = (
      raw: unknown,
      min: number,
      max: number
    ): number | null | undefined | "INVALID" => {
      if (raw === undefined) return undefined;
      if (raw === null || String(raw).trim() === "") return null;
      const normalized = String(raw).trim().replace(",", ".");
      const parsed = Number(normalized);
      if (!Number.isFinite(parsed) || parsed < min || parsed > max) {
        return "INVALID";
      }
      return parsed;
    };

    const latitude = parseCoordinate(data.latitude, -90, 90);
    if (latitude === "INVALID") {
      return NextResponse.json(
        { error: "Latitude must be a valid number between -90 and 90." },
        { status: 400 }
      );
    }

    const longitude = parseCoordinate(data.longitude, -180, 180);
    if (longitude === "INVALID") {
      return NextResponse.json(
        { error: "Longitude must be a valid number between -180 and 180." },
        { status: 400 }
      );
    }

    const existingConfig = await prisma.appConfig.findUnique({
      where: { id: 1 },
      select: { latitude: true, longitude: true },
    });
    const coordsChanged =
      (latitude !== undefined && latitude !== (existingConfig?.latitude ?? null)) ||
      (longitude !== undefined && longitude !== (existingConfig?.longitude ?? null));

    let gridColumns = undefined;
    if (data.gridColumns !== undefined) {
      const parsedCols = Number(data.gridColumns);
      if (!isNaN(parsedCols) && parsedCols >= 1 && parsedCols <= 12) {
        gridColumns = Math.round(parsedCols);
      }
    }

    const dashboardTitle =
      typeof data.dashboardTitle === "string"
        ? data.dashboardTitle.slice(0, 100).trim()
        : undefined;

    const locationName =
      typeof data.locationName === "string"
        ? data.locationName.slice(0, 100).trim()
        : data.locationName === null
        ? null
        : undefined;

    const onboardingSeen =
      data.onboardingSeen !== undefined
        ? Boolean(data.onboardingSeen)
        : undefined;

    const hasFactor = data.winterDormancyFactor !== undefined;
    const hasEnabled = data.winterDormancyEnabled !== undefined;

    const winterDormancyFactor = hasFactor
      ? snapSeasonalFactor(data.winterDormancyFactor)
      : hasEnabled
      ? snapSeasonalFactor(undefined, Boolean(data.winterDormancyEnabled))
      : undefined;

    const winterDormancyEnabled =
      winterDormancyFactor !== undefined
        ? winterDormancyFactor > 0
        : hasEnabled
        ? Boolean(data.winterDormancyEnabled)
        : undefined;

    const winterDormancyScope =
      data.winterDormancyScope !== undefined
        ? normalizeSeasonalScope(data.winterDormancyScope)
        : undefined;

    const winterDormancyPauseFertilizer =
      data.winterDormancyPauseFertilizer !== undefined
        ? Boolean(data.winterDormancyPauseFertilizer)
        : undefined;

    const config = await prisma.appConfig.upsert({
      where: { id: 1 },
      update: {
        onboardingSeen,
        language,
        gridColumns,
        dashboardTitle,
        latitude,
        longitude,
        locationName,
        lastWeatherSync: coordsChanged ? null : undefined,
        winterDormancyEnabled,
        winterDormancyFactor,
        winterDormancyScope,
        winterDormancyPauseFertilizer,
      },
      create: {
        id: 1,
        onboardingSeen: onboardingSeen || false,
        language: language || "en",
        gridColumns: gridColumns || 4,
        dashboardTitle: dashboardTitle || "My Jungle",
        latitude: latitude ?? null,
        longitude: longitude ?? null,
        locationName: locationName ?? null,
        winterDormancyEnabled: winterDormancyEnabled || false,
        winterDormancyFactor: winterDormancyFactor ?? 0,
        winterDormancyScope: winterDormancyScope || "winter",
        winterDormancyPauseFertilizer: winterDormancyPauseFertilizer ?? true,
      },
    });

    return NextResponse.json(config);
  } catch (error) {
    console.error("Update settings error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
