import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    await prisma.$queryRaw(Prisma.sql`SELECT 1`);
    return NextResponse.json({
      status: "ok",
      checks: { database: true },
    });
  } catch {
    return NextResponse.json(
      {
        status: "unhealthy",
        checks: { database: false },
      },
      { status: 503 },
    );
  }
}
