import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const q = searchParams.get("q") || "";
  const region = searchParams.getAll("region");
  const country = searchParams.getAll("country");
  const stage = searchParams.getAll("stage");
  const sector = searchParams.getAll("sector");
  const type = searchParams.getAll("type");
  const fundingModel = searchParams.getAll("fundingModel");
  const tier = searchParams.getAll("tier");
  const followOn = searchParams.getAll("followOn");
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "20", 10);
  const sort = searchParams.get("sort") || "name";
  const order = searchParams.get("order") || "asc";

  const where: Record<string, unknown> = { active: true };

  if (q) {
    where.OR = [
      { name: { contains: q } },
      { operatingOrganization: { contains: q } },
      { sectorFocus: { contains: q } },
      { strategicNotes: { contains: q } },
      { country: { contains: q } },
    ];
  }

  if (region.length > 0) {
    where.regionFocus = { in: region };
  }

  if (country.length > 0) {
    where.country = { in: country };
  }

  if (type.length > 0) {
    where.type = { in: type };
  }

  if (fundingModel.length > 0) {
    where.fundingModel = { in: fundingModel };
  }

  if (tier.length > 0) {
    where.tier = { in: tier };
  }

  if (followOn.length > 0) {
    where.followOnPotential = { in: followOn };
  }

  // For array fields stored as JSON strings, use contains
  const andConditions: Record<string, unknown>[] = [];
  if (stage.length > 0) {
    stage.forEach((s) => {
      andConditions.push({ stageFocus: { contains: s } });
    });
  }
  if (sector.length > 0) {
    sector.forEach((s) => {
      andConditions.push({ sectorFocus: { contains: s } });
    });
  }
  if (andConditions.length > 0) {
    where.AND = andConditions;
  }

  const orderBy: Record<string, string> = {};
  orderBy[sort] = order;

  const [programs, total] = await Promise.all([
    prisma.program.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.program.count({ where }),
  ]);

  // Parse JSON string fields back to arrays
  const parsed = programs.map((p) => ({
    ...p,
    stageFocus: JSON.parse(p.stageFocus),
    sectorFocus: JSON.parse(p.sectorFocus),
    notableAlumni: p.notableAlumni ? JSON.parse(p.notableAlumni) : [],
    keyBenefits: p.keyBenefits ? JSON.parse(p.keyBenefits) : [],
    investorBacking: p.investorBacking ? JSON.parse(p.investorBacking) : [],
  }));

  return NextResponse.json({
    programs: parsed,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
}
