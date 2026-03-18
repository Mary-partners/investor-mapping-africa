import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// Simple hash function for demo - in production use bcrypt
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return hash.toString(36);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.name || !body.email || !body.password) {
    return NextResponse.json(
      { error: "Name, email, and password are required" },
      { status: 400 }
    );
  }

  const existing = await prisma.user.findUnique({
    where: { email: body.email },
  });

  if (existing) {
    return NextResponse.json(
      { error: "An account with this email already exists" },
      { status: 409 }
    );
  }

  const user = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      company: body.company || null,
      role: body.role || null,
      password: simpleHash(body.password),
    },
  });

  // Also create a lead entry for this user
  await prisma.lead.create({
    data: {
      name: body.name,
      email: body.email,
      company: body.company || null,
      source: "registration",
    },
  });

  return NextResponse.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email },
  });
}
