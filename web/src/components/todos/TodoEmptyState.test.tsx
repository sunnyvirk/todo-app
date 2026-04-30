/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TodoEmptyState } from "./TodoEmptyState";

describe("TodoEmptyState", () => {
  it("shows empty copy", () => {
    render(<TodoEmptyState />);
    expect(screen.getByRole("status")).toHaveTextContent(/no todos yet/i);
  });
});
