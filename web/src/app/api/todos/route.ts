import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { internalServerError } from "@/lib/api/route-errors";
import { createTodoBodySchema } from "@/lib/validation/todo";

export const runtime = "nodejs";

export async function GET() {
  try {
    const rows = await prisma.todo.findMany({
      orderBy: { createdAt: "asc" },
    });
    const todos = rows.map((t) => ({
      id: t.id,
      description: t.description,
      completed: t.completed,
      createdAt: t.createdAt.toISOString(),
    }));
    return NextResponse.json({ todos });
  } catch {
    return internalServerError();
  }
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json(
      {
        error: {
          message: "Request body must be valid JSON",
          code: "INVALID_JSON",
        },
      },
      { status: 400 },
    );
  }

  const parsed = createTodoBodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          message: "Validation failed",
          code: "VALIDATION_ERROR",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 },
    );
  }

  try {
    const row = await prisma.todo.create({
      data: { description: parsed.data.description },
    });

    return NextResponse.json(
      {
        todo: {
          id: row.id,
          description: row.description,
          completed: row.completed,
          createdAt: row.createdAt.toISOString(),
        },
      },
      { status: 201 },
    );
  } catch {
    return internalServerError();
  }
}
