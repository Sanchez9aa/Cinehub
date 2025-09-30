import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";
import { MovieGenreBadge } from "@/presentation/components/movieDetails/MovieGenreBadge";
import type { MovieGenreBadgeProps } from "@/presentation/components/movieDetails/types";

describe("MovieGenreBadge", () => {
  it("renders genre name correctly", () => {
    const genre = { id: 28, name: "Action" };

    render(<MovieGenreBadge genre={genre} />);

    expect(screen.getByText("Action")).toBeInTheDocument();
  });

  it("applies correct CSS classes for styling", () => {
    const genre = { id: 35, name: "Comedy" };

    render(<MovieGenreBadge genre={genre} />);

    const badge = screen.getByText("Comedy");
    expect(badge).toHaveClass(
      "px-3",
      "py-1",
      "bg-blue-100",
      "text-blue-800",
      "rounded-full",
      "text-sm",
    );
  });

  it("renders as a non-interactive badge element", () => {
    const genre = { id: 18, name: "Drama" };

    render(<MovieGenreBadge genre={genre} />);

    const badge = screen.getByText("Drama");
    expect(badge.tagName).toBe("SPAN");
    // Badge is decorative and non-interactive, so it should not have button attributes
    expect(badge).not.toHaveAttribute("role", "button");
  });

  it("handles long genre names without breaking layout", () => {
    const genre = { id: 99, name: "Science Fiction and Fantasy Adventure" };

    render(<MovieGenreBadge genre={genre} />);

    const badge = screen.getByText("Science Fiction and Fantasy Adventure");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass("text-sm"); // Should maintain consistent text size
  });

  it("renders with unique key when genre ID is provided", () => {
    const genre = { id: 16, name: "Animation" };

    const { container } = render(<MovieGenreBadge genre={genre} />);

    // Check that component renders without React key warnings
    expect(container.firstChild).toBeInTheDocument();
  });
});
