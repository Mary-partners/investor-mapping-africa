import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const total = await prisma.program.count({ where: { active: true } });

  const programs = await prisma.program.findMany({
    where: { active: true },
    select: {
      country: true,
      regionFocus: true,
      type: true,
      tier: true,
      sectorFocus: true,
      fundingModel: true,
      followOnPotential: true,
    },
  });

  const countries = new Set(programs.map((p) => p.country));
  const regions = programs.reduce<Record<string, number>>((acc, p) => {
    acc[p.regionFocus] = (acc[p.regionFocus] || 0) + 1;
    return acc;
  }, {});
  const types = programs.reduce<Record<string, number>>((acc, p) => {
    acc[p.type] = (acc[p.type] || 0) + 1;
    return acc;
  }, {});
  const tiers = programs.reduce<Record<string, number>>((acc, p) => {
    if (p.tier) acc[p.tier] = (acc[p.tier] || 0) + 1;
    return acc;
  }, {});
  const fundingModels = programs.reduce<Record<string, number>>((acc, p) => {
    if (p.fundingModel) acc[p.fundingModel] = (acc[p.fundingModel] || 0) + 1;
    return acc;
  }, {});

  // Count sectors across all programs
  const sectors: Record<string, number> = {};
  programs.forEach((p) => {
    try {
      const sectorArr = JSON.parse(p.sectorFocus);
      sectorArr.forEach((s: string) => {
        sectors[s] = (sectors[s] || 0) + 1;
      });
    } catch {
      // skip
    }
  });

  return NextResponse.json({
    total,
    countries: countries.size,
    regions,
    types,
    tiers,
    fundingModels,
    sectors,
  });
}
