/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TodoList } from "./TodoList";

describe("TodoList", () => {
  it("renders todo descriptions", () => {
    const onToggle = vi.fn();
    const onDelete = vi.fn();
    render(
      <TodoList
        todos={[
          {
            id: "1",
            description: "Alpha",
            completed: false,
            createdAt: "2026-04-30T00:00:00.000Z",
          },
          {
            id: "2",
            description: "Beta",
            completed: true,
            createdAt: "2026-04-30T00:00:00.000Z",
          },
        ]}
        onToggle={onToggle}
        onDelete={onDelete}
      />,
    );

    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });
});
