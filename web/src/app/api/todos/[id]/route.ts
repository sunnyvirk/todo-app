import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { internalServerError } from "@/lib/api/route-errors";
import { patchTodoBodySchema } from "@/lib/validation/todo";

export const runtime = "nodejs";

function notFoundResponse() {
  return NextResponse.json(
    {
      error: {
        message: "Todo not found",
        code: "NOT_FOUND",
      },
    },
    { status: 404 },
  );
}

function isRecordNotFound(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2025"
  );
}

export async function PATCH(
  req: Request,
  segmentContext: { params: Promise<{ id: string }> },
) {
  const { id } = await segmentContext.params;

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

  const parsed = patchTodoBodySchema.safeParse(json);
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
    const row = await prisma.todo.update({
      where: { id },
      data: { completed: parsed.data.completed },
    });
    return NextResponse.json({
      todo: {
        id: row.id,
        description: row.description,
        completed: row.completed,
        createdAt: row.createdAt.toISOString(),
      },
    });
  } catch (error) {
    if (isRecordNotFound(error)) {
      return notFoundResponse();
    }
    return internalServerError();
  }
}

/** Successful DELETE returns **204 No Content** (no JSON body). */
export async function DELETE(
  _req: Request,
  segmentContext: { params: Promise<{ id: string }> },
) {
  const { id } = await segmentContext.params;

  try {
    await prisma.todo.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    if (isRecordNotFound(error)) {
      return notFoundResponse();
    }
    return internalServerError();
  }
}
