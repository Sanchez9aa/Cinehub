import type { GetMovieDetailsUseCase } from "@/application/usecases/GetMovieDetails";
import { createGetMovieDetailsUseCase } from "@/application/usecases/GetMovieDetails";
import type { GetPopularMoviesUseCase } from "@/application/usecases/GetPopularMovies";
import { createGetPopularMoviesUseCase } from "@/application/usecases/GetPopularMovies";
import type { SearchMoviesUseCase } from "@/application/usecases/SearchMovies";
import { createSearchMoviesUseCase } from "@/application/usecases/SearchMovies";
import type { ImageRepository } from "@/domain/repositories/ImageRepository";
import type { MovieRepository } from "@/domain/repositories/MovieRepository";
import { createImageAdapter } from "@/infrastructure/adapters/ImageAdapter";
import { createTMDBAdapter } from "@/infrastructure/adapters/TMDBAdapter";
import { getServerConfig } from "@/infrastructure/config/server-env";

export interface Dependencies {
  movieRepository: MovieRepository;
  imageRepository: ImageRepository;
  getPopularMoviesUseCase: GetPopularMoviesUseCase;
  getMovieDetailsUseCase: GetMovieDetailsUseCase;
  searchMoviesUseCase: SearchMoviesUseCase;
}

export function createDependencies(): Dependencies {
  const config = getServerConfig();

  // Infrastructure Layer
  const movieRepository = createTMDBAdapter({
    baseURL: config.baseUrl,
    timeout: 5000,
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    // No default cache - dynamic data (popular, search) changes frequently
    // Cache is applied per-endpoint in the adapter
  });

  const imageRepository = createImageAdapter({
    baseURL: config.imageBaseUrl,
  });

  // Application Layer (Use Cases)
  const getPopularMoviesUseCase = createGetPopularMoviesUseCase(
    movieRepository,
    imageRepository,
  );

  const getMovieDetailsUseCase = createGetMovieDetailsUseCase(
    movieRepository,
    imageRepository,
  );

  const searchMoviesUseCase = createSearchMoviesUseCase(
    movieRepository,
    imageRepository,
  );

  return {
    movieRepository,
    imageRepository,
    getPopularMoviesUseCase,
    getMovieDetailsUseCase,
    searchMoviesUseCase,
  };
}
