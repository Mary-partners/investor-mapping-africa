import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const lead = await prisma.lead.create({
    data: {
      name: body.name,
      email: body.email,
      company: body.company || null,
      stage: body.stage || null,
      sector: body.sector || null,
      region: body.region || null,
      message: body.message || null,
      searchQuery: body.searchQuery || null,
      source: body.source || "no_match_popup",
    },
  });

  return NextResponse.json({ success: true, id: lead.id });
}
