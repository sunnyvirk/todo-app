/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ListFetchError } from "./ListFetchError";

describe("ListFetchError", () => {
  it("shows dedicated error copy distinct from empty state", () => {
    render(
      <ListFetchError message="Server unavailable" onRetry={vi.fn()} />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent(/couldn.*load your todos/i);
    expect(screen.getByText(/server unavailable/i)).toBeInTheDocument();
    expect(screen.queryByText(/no todos yet/i)).not.toBeInTheDocument();
  });

  it("calls onRetry when Retry is clicked", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<ListFetchError message="oops" onRetry={onRetry} />);
    await user.click(screen.getByRole("button", { name: /retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
