export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  applySeasonalAndWeatherAdjustments,
  resolveSeasonalConfig,
} from "@/lib/seasonal";
import { getDaysLeft, isPlantDue } from "@/lib/plantCare";

export async function GET() {
  try {
    const [rawPlants, config] = await Promise.all([
      prisma.plant.findMany({
        where: { isArchived: false },
        include: { location: true },
      }),
      prisma.appConfig.findUnique({ where: { id: 1 } }),
    ]);

    const seasonal = resolveSeasonalConfig(config);
    const plants = rawPlants.map((p) =>
      applySeasonalAndWeatherAdjustments(p, {
        rainTier: config?.weatherRainTier || 0,
        heatTier: config?.weatherHeatTier || 0,
        frostWarning: Boolean(config?.weatherFrostWarning),
        seasonal,
      })
    );
    const now = new Date();

    // Match Dashboard calendar-day logic and sort most overdue first
    const overduePlants = plants
      .filter((p) => isPlantDue(p, now))
      .map((p) => ({
        id: p.id,
        name: p.name,
        location: p.location?.name || "Unassigned",
        waterDueDays: getDaysLeft(p.lastWatered, p.waterInterval, now) ?? 9999,
      }))
      .sort((a, b) => a.waterDueDays - b.waterDueDays);
    
    return NextResponse.json({ status: "success", count: overduePlants.length, overdue: overduePlants });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
