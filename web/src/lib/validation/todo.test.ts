import { describe, expect, it } from "vitest";
import {
  createTodoBodySchema,
  patchTodoBodySchema,
  TODO_DESCRIPTION_MAX,
} from "./todo";

describe("createTodoBodySchema", () => {
  it("accepts a trimmed non-empty string", () => {
    const r = createTodoBodySchema.safeParse({
      description: "  Buy milk  ",
    });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.description).toBe("Buy milk");
  });

  it("rejects empty string after trim", () => {
    const r = createTodoBodySchema.safeParse({ description: "   " });
    expect(r.success).toBe(false);
  });

  it("rejects oversize description", () => {
    const r = createTodoBodySchema.safeParse({
      description: "x".repeat(TODO_DESCRIPTION_MAX + 1),
    });
    expect(r.success).toBe(false);
  });
});

describe("patchTodoBodySchema", () => {
  it("accepts completed boolean", () => {
    const r = patchTodoBodySchema.safeParse({ completed: false });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.completed).toBe(false);
  });

  it("rejects missing completed", () => {
    const r = patchTodoBodySchema.safeParse({});
    expect(r.success).toBe(false);
  });
});
