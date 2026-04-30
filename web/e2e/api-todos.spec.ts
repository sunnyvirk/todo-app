import { test, expect } from "@playwright/test";

test("GET /api/todos returns 200 and a todos array", async ({ request }) => {
  const res = await request.get("/api/todos");
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body).toMatchObject({ todos: expect.any(Array) });
  for (const todo of body.todos as object[]) {
    expect(todo).toMatchObject({
      id: expect.any(String),
      description: expect.any(String),
      completed: expect.any(Boolean),
      createdAt: expect.any(String),
    });
  }
});
