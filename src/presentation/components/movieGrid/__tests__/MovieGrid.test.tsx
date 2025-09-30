import { render } from "@testing-library/react";
import React from "react";
import { describe, expect, it, vi } from "vitest";
import { MovieGrid } from "@/presentation/components/movieGrid/MovieGrid";
import type { Movie } from "@/types/movie";

// Mock useRouter
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

describe("MovieGrid", () => {
  const mockMovie: Movie[] = [
    {
      id: 550,
      title: "Fight Club",
      overview:
        "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.",
      poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
      backdrop_path: "/fCayJrkfRaCRCTh8GqN30f8oyQF.jpg",
      release_date: "1999-10-15",
      genre_ids: [18, 53, 35],
      adult: false,
      original_language: "en",
      original_title: "Fight Club",
      popularity: 61.416,
      video: false,
      vote_average: 8.433,
      vote_count: 27259,
    },
    {
      id: 551,
      title: "Fight Club 2",
      overview:
        "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.",
      poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
      backdrop_path: "/fCayJrkfRaCRCTh8GqN30f8oyQF.jpg",
      release_date: "1999-10-15",
      genre_ids: [18, 53, 35],
      adult: false,
      original_language: "en",
      original_title: "Fight Club 2",
      popularity: 61.416,
      video: false,
      vote_average: 8.433,
      vote_count: 27259,
    },
  ];

  describe("Rendering", () => {
    it("should render correctly", () => {
      render(<MovieGrid movies={mockMovie} />);
    });

    it("should render correct number of movies", () => {
      const { getAllByTestId } = render(<MovieGrid movies={mockMovie} />);
      expect(getAllByTestId("movie-card").length).toBe(mockMovie.length);
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty movie list", () => {
      const { getByText } = render(<MovieGrid movies={[]} />);
      expect(getByText("No movies available")).toBeInTheDocument();
    });
  });
});
