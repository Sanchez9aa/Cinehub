import type { MovieDetailsDTO } from "@/application/dto/MovieDetailsDTO";

/**
 * Mock MovieDetailsDTO for testing
 */
export const mockMovieDetailsDTO: MovieDetailsDTO = {
  id: 603,
  title: "The Matrix",
  overview:
    "A computer programmer is led into the world of the Matrix by a mysterious hacker who wants to show him the truth about reality.",
  posterURL: "https://image.tmdb.org/t/p/w500/poster.jpg",
  backdropURL: "https://image.tmdb.org/t/p/w1280/backdrop.jpg",
  releaseDate: "1999-03-31",
  rating: 8.7,
  ratingDescription: "Excellent",
  formattedRating: "8.7/10",
  voteCount: 24856,
  genres: [
    { id: 28, name: "Action" },
    { id: 878, name: "Science Fiction" },
  ],
  runtime: 136,
  budget: 63000000,
  revenue: 467222824,
  productionCountries: [{ iso3166_1: "US", name: "United States of America" }],
  spokenLanguages: [{ iso639_1: "en", name: "English" }],
  status: "Released",
  tagline: "Welcome to the Real World",
  popularity: 85.123,
  adult: false,
  originalLanguage: "en",
  originalTitle: "The Matrix",
  video: false,
};

export const mockMovieDetailsDTOMinimal: MovieDetailsDTO = {
  id: 1,
  title: "Test Movie",
  overview: "A test movie overview",
  posterURL: "",
  backdropURL: "",
  releaseDate: "2024-01-01",
  rating: 0,
  ratingDescription: "Not Rated",
  formattedRating: "0.0/10",
  voteCount: 0,
  genres: [],
  runtime: 0,
  budget: 0,
  revenue: 0,
  productionCountries: [],
  spokenLanguages: [],
  status: "Released",
  tagline: "",
  popularity: 0,
  adult: false,
  originalLanguage: "en",
  originalTitle: "Test Movie",
  video: false,
};
