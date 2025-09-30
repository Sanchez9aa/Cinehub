import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";
import { MovieOverview } from "@/presentation/components/movieDetails/MovieOverview";

describe("MovieOverview", () => {
  it("renders overview text correctly", () => {
    const overview =
      "A computer programmer is led into the world of the Matrix.";

    render(<MovieOverview overview={overview} />);

    expect(screen.getByText(overview)).toBeInTheDocument();
  });

  it('displays "Overview" heading', () => {
    const overview = "Test overview";

    render(<MovieOverview overview={overview} />);

    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });

  it("shows fallback message when overview is empty", () => {
    render(<MovieOverview overview="" />);

    expect(
      screen.getByText("No overview available for this movie."),
    ).toBeInTheDocument();
  });

  it("applies correct styling classes", () => {
    const overview = "Test overview";

    render(<MovieOverview overview={overview} />);

    const overviewText = screen.getByText(overview);
    expect(overviewText).toHaveClass(
      "text-gray-700",
      "text-lg",
      "leading-relaxed",
    );
  });

  it("renders as a section with proper semantic structure", () => {
    const overview = "Test overview";

    render(<MovieOverview overview={overview} />);

    const section = screen.getByRole("region");
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe("SECTION");
  });
});
