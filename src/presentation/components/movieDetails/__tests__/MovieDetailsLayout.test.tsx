import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";
import { MovieDetailsLayout } from "@/presentation/components/movieDetails/MovieDetailsLayout";
import type { MovieDetails } from "@/types/movie";

describe("MovieDetailsLayout", () => {
  const mockMovie: MovieDetails = {
    id: 603,
    title: "The Matrix",
    overview: "A computer programmer is led into the world of the Matrix.",
    poster_path: "/poster.jpg",
    backdrop_path: "/backdrop.jpg",
    release_date: "1999-03-31",
    vote_average: 8.7,
    vote_count: 24856,
    genre_ids: [],
    popularity: 85.123,
    adult: false,
    original_language: "en",
    original_title: "The Matrix",
    video: false,
    genres: [
      { id: 28, name: "Action" },
      { id: 878, name: "Science Fiction" },
    ],
    runtime: 136,
    budget: 63000000,
    revenue: 467222824,
    production_countries: [],
    spoken_languages: [],
    status: "Released",
    tagline: "Welcome to the Real World",
  };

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
        "A computer programmer is led into the world of the Matrix.",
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
