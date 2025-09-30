import type { Movie, MovieDetails } from "@/domain/entities/Movie";
import type { MovieId } from "@/domain/value-objects/MovieId";

export interface MovieListResult {
  movies: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}

export interface MovieRepository {
  getPopularMovies(page: number): Promise<MovieListResult>;
  getMovieDetails(movieId: MovieId): Promise<MovieDetails>;
  searchMovies(query: string, page: number): Promise<MovieListResult>;
}
