"use server";

import type { MovieDetailsDTO } from "@/application/dto/MovieDetailsDTO";
import type { MovieListDTO } from "@/application/dto/MovieListDTO";
import { createDependencies } from "@/infrastructure/config/dependencies";

export async function getPopularMovies(
  page: number = 1,
): Promise<MovieListDTO> {
  const dependencies = createDependencies();
  return await dependencies.getPopularMoviesUseCase.execute(page);
}

export async function getMovieDetails(
  movieId: string,
): Promise<MovieDetailsDTO> {
  const dependencies = createDependencies();
  return await dependencies.getMovieDetailsUseCase.execute(movieId);
}

export async function searchMovies(
  query: string,
  page: number = 1,
): Promise<MovieListDTO> {
  const dependencies = createDependencies();
  return await dependencies.searchMoviesUseCase.execute(query, page);
}
