import { beforeEach, describe, expect, it, vi } from "vitest";
import { Prisma } from "@prisma/client";

vi.mock("@/lib/db", () => ({
  prisma: {
    todo: {
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

import { DELETE, PATCH } from "./route";
import { prisma } from "@/lib/db";

function notFoundError(): Prisma.PrismaClientKnownRequestError {
  return new Prisma.PrismaClientKnownRequestError(
    "Record to update not found.",
    {
      code: "P2025",
      clientVersion: "test",
      meta: { modelName: "Todo", cause: "Record to update not found." },
    },
  );
}

describe("PATCH /api/todos/[id]", () => {
  beforeEach(() => {
    vi.mocked(prisma.todo.update).mockReset();
  });

  it("returns 200 with todo", async () => {
    const createdAt = new Date("2026-05-01T10:00:00.000Z");
    vi.mocked(prisma.todo.update).mockResolvedValue({
      id: "x1",
      description: "Hi",
      completed: true,
      createdAt,
    });

    const req = new Request("http://localhost/api/todos/x1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    });

    const res = await PATCH(req, {
      params: Promise.resolve({ id: "x1" }),
    });

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      todo: {
        id: "x1",
        description: "Hi",
        completed: true,
        createdAt: "2026-05-01T10:00:00.000Z",
      },
    });
  });

  it("returns 404 when todo does not exist", async () => {
    vi.mocked(prisma.todo.update).mockRejectedValue(notFoundError());

    const req = new Request("http://localhost/api/todos/missing", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    });

    const res = await PATCH(req, {
      params: Promise.resolve({ id: "missing" }),
    });

    expect(res.status).toBe(404);
    expect((await res.json()).error.code).toBe("NOT_FOUND");
  });

  it("returns 400 for invalid body", async () => {
    const req = new Request("http://localhost/api/todos/x1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: "yes" }),
    });

    const res = await PATCH(req, {
      params: Promise.resolve({ id: "x1" }),
    });

    expect(res.status).toBe(400);
    expect((await res.json()).error.code).toBe("VALIDATION_ERROR");
  });

  it("returns 500 when update fails unexpectedly", async () => {
    vi.mocked(prisma.todo.update).mockRejectedValue(new Error("db exploded"));
    const req = new Request("http://localhost/api/todos/x1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    });
    const res = await PATCH(req, {
      params: Promise.resolve({ id: "x1" }),
    });
    expect(res.status).toBe(500);
    expect((await res.json()).error.code).toBe("INTERNAL");
  });
});

describe("DELETE /api/todos/[id]", () => {
  beforeEach(() => {
    vi.mocked(prisma.todo.delete).mockReset();
  });

  it("returns 204 with no body", async () => {
    vi.mocked(prisma.todo.delete).mockResolvedValue({
      id: "x1",
      description: "Hi",
      completed: false,
      createdAt: new Date(),
    });

    const req = new Request("http://localhost/api/todos/x1", {
      method: "DELETE",
    });

    const res = await DELETE(req, {
      params: Promise.resolve({ id: "x1" }),
    });

    expect(res.status).toBe(204);
    expect(await res.text()).toBe("");
  });

  it("returns 404 when todo does not exist", async () => {
    vi.mocked(prisma.todo.delete).mockRejectedValue(notFoundError());

    const req = new Request("http://localhost/api/todos/missing", {
      method: "DELETE",
    });

    const res = await DELETE(req, {
      params: Promise.resolve({ id: "missing" }),
    });

    expect(res.status).toBe(404);
    expect((await res.json()).error.code).toBe("NOT_FOUND");
  });
});
