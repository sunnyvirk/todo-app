/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { NewTodoForm } from "./NewTodoForm";

describe("NewTodoForm", () => {
  it("submits trimmed description and clears the input", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<NewTodoForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/new task/i), "  Buy milk  ");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(onSubmit).toHaveBeenCalledWith("Buy milk");
    expect(screen.getByLabelText(/new task/i)).toHaveValue("");
  });

  it("keeps input when submit fails", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue(new Error("network"));
    render(<NewTodoForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/new task/i), "Fail me");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(onSubmit).toHaveBeenCalled();
    expect(screen.getByLabelText(/new task/i)).toHaveValue("Fail me");
  });
});
