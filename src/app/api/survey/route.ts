import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const response = await prisma.surveyResponse.create({
    data: {
      email: body.email || null,
      raisingAmount: body.raisingAmount || null,
      industry: body.industry || null,
      closeTimeline: body.closeTimeline || null,
      biggestFear: body.biggestFear || null,
    },
  });

  return NextResponse.json({ success: true, id: response.id });
}
