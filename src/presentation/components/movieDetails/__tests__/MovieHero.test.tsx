import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";
import { MovieHero } from "@/presentation/components/movieDetails/MovieHero";
import type { MovieHeroProps } from "@/presentation/components/movieDetails/types";

describe("MovieHero", () => {
  const mockProps: MovieHeroProps = {
    title: "The Matrix",
    releaseYear: 1999,
    tagline: "Welcome to the Real World",
    rating: 8.7,
    runtime: 136,
    genres: [
      { id: 28, name: "Action" },
      { id: 878, name: "Science Fiction" },
    ],
    backdropUrl: "https://image.tmdb.org/backdrop.jpg",
    posterUrl: "https://image.tmdb.org/poster.jpg",
  };

  it("renders movie title and release year correctly", () => {
    render(<MovieHero {...mockProps} />);

    expect(screen.getByText("The Matrix")).toBeInTheDocument();
    expect(screen.getByText("(1999)")).toBeInTheDocument();
  });

  it("displays tagline when provided", () => {
    render(<MovieHero {...mockProps} />);

    expect(screen.getByText('"Welcome to the Real World"')).toBeInTheDocument();
  });

  it("does not render tagline section when tagline is empty", () => {
    const propsWithoutTagline = { ...mockProps, tagline: undefined };

    render(<MovieHero {...propsWithoutTagline} />);

    expect(screen.queryByText('"')).not.toBeInTheDocument();
  });

  it("displays rating in correct format", () => {
    render(<MovieHero {...mockProps} />);

    expect(screen.getByText("8.7/10")).toBeInTheDocument();
    expect(screen.getByText("⭐")).toBeInTheDocument();
  });

  it("displays runtime in minutes", () => {
    render(<MovieHero {...mockProps} />);

    expect(screen.getByText("136 min")).toBeInTheDocument();
  });

  it("renders genres correctly", () => {
    render(<MovieHero {...mockProps} />);

    expect(screen.getByText("Action, Science Fiction")).toBeInTheDocument();
  });

  it("displays poster image with correct alt text", () => {
    render(<MovieHero {...mockProps} />);

    const posterImage = screen.getByAltText("The Matrix poster");
    expect(posterImage).toBeInTheDocument();
    // Next.js Image optimizes URLs, just check it exists and has correct alt
    expect(posterImage.getAttribute("src")).toBeTruthy();
    expect(posterImage).toHaveAttribute("alt", "The Matrix poster");
  });

  it("applies backdrop image as background when provided", () => {
    render(<MovieHero {...mockProps} />);

    const heroSection = screen.getByTestId("movie-hero");
    expect(heroSection).toHaveStyle({
      backgroundImage:
        "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(https://image.tmdb.org/backdrop.jpg)",
    });
  });

  it("uses fallback gradient when no backdrop provided", () => {
    const propsWithoutBackdrop = { ...mockProps, backdropUrl: undefined };

    render(<MovieHero {...propsWithoutBackdrop} />);

    const heroSection = screen.getByTestId("movie-hero");
    expect(heroSection).toHaveStyle({
      backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    });
  });

  it("uses placeholder image when no poster provided", () => {
    const propsWithoutPoster = { ...mockProps, posterUrl: undefined };

    render(<MovieHero {...propsWithoutPoster} />);

    const posterImage = screen.getByAltText("The Matrix poster");
    // Check that placeholder is being used in the optimized URL
    expect(posterImage.getAttribute("src")).toContain("placeholder");
  });
});
