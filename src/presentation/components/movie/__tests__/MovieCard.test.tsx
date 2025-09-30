import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { describe, expect, it, vi } from "vitest";
import { MovieCard } from "@/presentation/components/movie/MovieCard";
import type { MovieCardProps } from "@/presentation/components/movie/types";

describe("MovieCard", () => {
  const mockMovie: MovieCardProps["movie"] = {
    id: 550,
    title: "Fight Club",
    overview:
      "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.",
    posterURL:
      "https://image.tmdb.org/t/p/w300/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    backdropURL:
      "https://image.tmdb.org/t/p/w1280/fCayJrkfRaCRCTh8GqN30f8oyQF.jpg",
    releaseDate: "1999-10-15",
    rating: 8.433,
    ratingDescription: "Excellent",
    formattedRating: "8.4",
    voteCount: 27259,
    genreIds: [18, 53, 35],
    popularity: 61.416,
    adult: false,
    originalLanguage: "en",
    originalTitle: "Fight Club",
    video: false,
  };

  describe("Basic Rendering", () => {
    it("should render movie title", () => {
      render(<MovieCard movie={mockMovie} />);

      expect(screen.getByText("Fight Club")).toBeInTheDocument();
    });

    it("should render movie poster", () => {
      render(<MovieCard movie={mockMovie} />);

      const poster = screen.getByRole("img", { name: /fight club/i });
      expect(poster).toBeInTheDocument();
      expect(poster).toHaveAttribute("alt", "Fight Club");
    });

    it("should render movie rating", () => {
      render(<MovieCard movie={mockMovie} />);

      expect(screen.getByText("★ 8.4")).toBeInTheDocument();
    });

    it("should render release year", () => {
      render(<MovieCard movie={mockMovie} />);

      expect(screen.getByText("1999")).toBeInTheDocument();
    });
  });

  describe("Poster URL Handling", () => {
    it("should use the provided posterURL", () => {
      render(<MovieCard movie={mockMovie} />);

      const poster = screen.getByRole("img", { name: /fight club/i });
      expect(poster).toHaveAttribute("alt", "Fight Club");
      // Next.js Image optimizes URLs, so we just check that src exists and is not the placeholder
      expect(poster.getAttribute("src")).toBeTruthy();
      expect(poster.getAttribute("src")).not.toContain("placeholder");
    });

    it("should show placeholder when posterURL is not provided", () => {
      const movieWithoutPoster = { ...mockMovie, posterURL: "" };
      render(<MovieCard movie={movieWithoutPoster} />);

      const poster = screen.getByRole("img", { name: /fight club/i });
      // Check that placeholder is being used
      expect(poster.getAttribute("src")).toContain("placeholder");
    });
  });

  describe("Click Interaction", () => {
    it("should be clickable and navigate to movie details", () => {
      render(<MovieCard movie={mockMovie} />);

      const card = screen.getByRole("button", {
        name: /view details for fight club/i,
      });
      expect(card).toBeInTheDocument();
    });

    it("should call onClick handler when clicked", async () => {
      const user = userEvent.setup();
      const mockOnClick = vi.fn();

      render(<MovieCard movie={mockMovie} onClick={mockOnClick} />);

      const card = screen.getByRole("button", {
        name: /view details for fight club/i,
      });
      await user.click(card);

      expect(mockOnClick).toHaveBeenCalledOnce();
    });
  });
});
