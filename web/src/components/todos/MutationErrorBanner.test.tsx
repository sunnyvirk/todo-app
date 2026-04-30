/**
 * @vitest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MutationErrorBanner } from "./MutationErrorBanner";

describe("MutationErrorBanner", () => {
  it("renders nothing when message is null", () => {
    const { container } = render(<MutationErrorBanner message={null} />);
    expect(container.firstChild).toBeNull();
  });

  it("shows mutation failure text", () => {
    render(<MutationErrorBanner message="Could not save" />);
    expect(screen.getByRole("alert")).toHaveTextContent(/could not save/i);
  });
});
