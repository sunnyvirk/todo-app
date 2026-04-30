/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TodoItem } from "./TodoItem";

describe("TodoItem", () => {
  const todo = {
    id: "a1",
    description: "Buy milk",
    completed: false,
    createdAt: "2026-05-01T12:00:00.000Z",
  };

  it("shows description and created line", () => {
    render(
      <ul>
        <TodoItem
          todo={todo}
          onToggle={vi.fn()}
          onDelete={vi.fn()}
        />
      </ul>,
    );
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.getByText(/created/i)).toBeInTheDocument();
  });

  it("calls onToggle when checkbox changes", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(
      <ul>
        <TodoItem todo={todo} onToggle={onToggle} onDelete={vi.fn()} />
      </ul>,
    );
    const boxes = screen.getAllByRole("checkbox", {
      name: /mark "buy milk" as done/i,
    });
    await user.click(boxes[boxes.length - 1]!);
    expect(onToggle).toHaveBeenCalledWith("a1", true);
  });

  it("calls onDelete when delete is pressed", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(
      <ul>
        <TodoItem todo={todo} onToggle={vi.fn()} onDelete={onDelete} />
      </ul>,
    );
    const deletes = screen.getAllByRole("button", {
      name: /delete todo: buy milk/i,
    });
    await user.click(deletes[deletes.length - 1]!);
    expect(onDelete).toHaveBeenCalledWith("a1");
  });
});
