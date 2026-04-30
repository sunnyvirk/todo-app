import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db", () => ({
  prisma: {
    todo: {
      findMany: vi.fn(),
      create: vi.fn(),
    },
  },
}));

import { GET, POST } from "./route";
import { prisma } from "@/lib/db";

describe("GET /api/todos", () => {
  beforeEach(() => {
    vi.mocked(prisma.todo.findMany).mockResolvedValue([]);
  });

  it("returns 200 and { todos: [] } when the database has no rows", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ todos: [] });
  });

  it("serializes todos with ISO createdAt strings", async () => {
    const createdAt = new Date("2026-04-30T12:00:00.000Z");
    vi.mocked(prisma.todo.findMany).mockResolvedValue([
      {
        id: "c1",
        description: "Buy milk",
        completed: false,
        createdAt,
      },
    ]);
    const res = await GET();
    const body = await res.json();
    expect(body.todos).toEqual([
      {
        id: "c1",
        description: "Buy milk",
        completed: false,
        createdAt: "2026-04-30T12:00:00.000Z",
      },
    ]);
  });

  it("returns 500 with error JSON when the database errors", async () => {
    vi.mocked(prisma.todo.findMany).mockRejectedValue(new Error("db down"));
    const res = await GET();
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body.error.code).toBe("INTERNAL");
    expect(typeof body.error.message).toBe("string");
  });
});

describe("POST /api/todos", () => {
  it("returns 201 and { todo } on success", async () => {
    const createdAt = new Date("2026-04-30T12:00:00.000Z");
    vi.mocked(prisma.todo.create).mockResolvedValue({
      id: "n1",
      description: "Hello",
      completed: false,
      createdAt,
    });

    const req = new Request("http://localhost/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: "Hello" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({
      todo: {
        id: "n1",
        description: "Hello",
        completed: false,
        createdAt: "2026-04-30T12:00:00.000Z",
      },
    });
  });

  it("returns 400 when description is empty after trim", async () => {
    const req = new Request("http://localhost/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: "   " }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });

  it("returns 400 when description exceeds max length", async () => {
    const req = new Request("http://localhost/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: "x".repeat(2001) }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    expect((await res.json()).error.code).toBe("VALIDATION_ERROR");
  });

  it("returns 400 for invalid JSON body", async () => {
    const req = new Request("http://localhost/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    expect((await res.json()).error.code).toBe("INVALID_JSON");
  });

  it("returns 500 when create fails unexpectedly", async () => {
    vi.mocked(prisma.todo.create).mockRejectedValue(new Error("db"));
    const req = new Request("http://localhost/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: "Hello" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(500);
    expect((await res.json()).error.code).toBe("INTERNAL");
  });
});
