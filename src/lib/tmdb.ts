import { getServerConfig } from "@/infrastructure/config/server-env";

const tmdbConfig = getServerConfig();

import type {
  BackdropSize,
  MovieDetails,
  MovieListResponse,
  PosterSize,
} from "@/types/movie";
import {
  fetchWithApiErrorHandling,
  parseApiJsonSafely,
} from "./api-error-handler";
import {
  validateMovieDetails,
  validateMovieId,
  validateMovieListResponse,
  validatePageNumber,
} from "./validators";

export async function getPopularMovies(
  page: number = 1,
): Promise<MovieListResponse> {
  // Validate input parameters
  validatePageNumber(page);

  const response = await fetchWithApiErrorHandling(
    `${tmdbConfig.baseUrl}/movie/popular?page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${tmdbConfig.apiKey}`,
        "Content-Type": "application/json",
      },
    },
    "TMDB",
    5000,
    { resourceType: "movie" },
  );

  // Parse and validate response
  const data = await parseApiJsonSafely<MovieListResponse>(response, "TMDB");
  validateMovieListResponse(data);

  return data;
}

export async function getMovieDetails(movieId: string): Promise<MovieDetails> {
  // Validate input parameters
  validateMovieId(movieId);

  const response = await fetchWithApiErrorHandling(
    `${tmdbConfig.baseUrl}/movie/${movieId}`,
    {
      headers: {
        Authorization: `Bearer ${tmdbConfig.apiKey}`,
        "Content-Type": "application/json",
      },
    },
    "TMDB",
    5000,
    { resourceType: "movie", resourceId: movieId },
  );

  // Parse and validate response
  const data = await parseApiJsonSafely<MovieDetails>(response, "TMDB");
  validateMovieDetails(data);

  return data;
}

export function getPosterURL(
  posterPath: string | null,
  size: PosterSize = "w300",
): string {
  if (!posterPath) return "/placeholder-movie.jpg";
  return `${tmdbConfig.imageBaseUrl}/${size}${posterPath}`;
}

export function getBackdropURL(
  backdropPath: string | null,
  size: BackdropSize = "w1280",
): string {
  if (!backdropPath) return "/placeholder-backdrop.jpg";
  return `${tmdbConfig.imageBaseUrl}/${size}${backdropPath}`;
}
