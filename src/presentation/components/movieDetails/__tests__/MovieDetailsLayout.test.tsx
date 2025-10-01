import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";
import { MovieDetailsLayout } from "@/presentation/components/movieDetails/MovieDetailsLayout";
import { mockMovieDetailsDTO } from "@/presentation/components/movieDetails/__tests__/fixtures/movieDetailsFixtures";

describe("MovieDetailsLayout", () => {
  const mockMovie = mockMovieDetailsDTO;

  it("renders all main components", () => {
    render(<MovieDetailsLayout movie={mockMovie} />);

    // Check that main sections are present
    expect(screen.getByTestId("movie-hero")).toBeInTheDocument();
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Movie Details")).toBeInTheDocument();
  });

  it("applies correct layout structure", () => {
    render(<MovieDetailsLayout movie={mockMovie} />);

    const container = screen.getByRole("main");
    expect(container).toHaveClass("min-h-screen", "bg-gray-50");

    const gridLayout = container.querySelector(".grid");
    expect(gridLayout).toHaveClass("grid-cols-1", "lg:grid-cols-3", "gap-8");
  });

  it("passes correct data to child components", () => {
    render(<MovieDetailsLayout movie={mockMovie} />);

    // Check that movie data is passed correctly
    expect(screen.getByText("The Matrix")).toBeInTheDocument();
    expect(screen.getByText("(1999)")).toBeInTheDocument();
    expect(
      screen.getByText(
        /A computer programmer is led into the world of the Matrix/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Released")).toBeInTheDocument();
    expect(screen.getByText("Action")).toBeInTheDocument();
    expect(screen.getByText("Science Fiction")).toBeInTheDocument();
  });

  it("renders with ErrorBoundary wrapper", () => {
    render(<MovieDetailsLayout movie={mockMovie} />);

    // The ErrorBoundary should be present (though we can't test it failing without throwing)
    expect(screen.getByRole("main")).toBeInTheDocument();
  });
});
