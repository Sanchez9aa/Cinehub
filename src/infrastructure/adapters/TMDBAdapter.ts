import type { Movie, MovieDetails } from "@/domain/entities/Movie";
import type {
  MovieListResult,
  MovieRepository,
} from "@/domain/repositories/MovieRepository";
import type { MovieId } from "@/domain/value-objects/MovieId";
import { createRating } from "@/domain/value-objects/Rating";
import { createApiClient } from "@/infrastructure/http/api-client";
import type { ApiClientConfig } from "@/infrastructure/http/types";
import type {
  TMDBMovie,
  TMDBMovieDetails,
  TMDBMovieListResponse,
} from "./types";

export function createTMDBAdapter(config: ApiClientConfig): MovieRepository {
  const apiClient = createApiClient(config);

  function mapTMDBMovieToMovie(tmdbMovie: TMDBMovie): Movie {
    // Log movies with suspicious ratings for debugging
    const voteAvg = tmdbMovie.vote_average;
    if (typeof voteAvg !== "number" || voteAvg < 0 || voteAvg > 10) {
      console.warn(
        `[TMDB] ⚠️  Invalid rating for "${tmdbMovie.title}" (ID: ${tmdbMovie.id}): ${voteAvg}`,
      );
    }

    return {
      id: tmdbMovie.id,
      title: tmdbMovie.title,
      overview: tmdbMovie.overview,
      posterPath: tmdbMovie.poster_path,
      backdropPath: tmdbMovie.backdrop_path,
      releaseDate: tmdbMovie.release_date,
      rating: createRating(tmdbMovie.vote_average),
      voteCount: tmdbMovie.vote_count,
      genreIds: tmdbMovie.genre_ids,
      popularity: tmdbMovie.popularity,
      adult: tmdbMovie.adult,
      originalLanguage: tmdbMovie.original_language,
      originalTitle: tmdbMovie.original_title,
      video: tmdbMovie.video,
    };
  }

  function mapTMDBMovieDetailsToMovieDetails(
    tmdbMovieDetails: TMDBMovieDetails,
  ): MovieDetails {
    return {
      ...mapTMDBMovieToMovie(tmdbMovieDetails),
      genres: tmdbMovieDetails.genres.map((genre) => ({
        id: genre.id,
        name: genre.name,
      })),
      runtime: tmdbMovieDetails.runtime,
      budget: tmdbMovieDetails.budget,
      revenue: tmdbMovieDetails.revenue,
      productionCountries: tmdbMovieDetails.production_countries.map(
        (country) => ({
          iso3166_1: country.iso_3166_1,
          name: country.name,
        }),
      ),
      spokenLanguages: tmdbMovieDetails.spoken_languages.map((language) => ({
        iso639_1: language.iso_639_1,
        name: language.name,
      })),
      status: tmdbMovieDetails.status,
      tagline: tmdbMovieDetails.tagline,
    };
  }

  return {
    async getPopularMovies(page: number): Promise<MovieListResult> {
      // Cache for 1 hour - balances freshness vs API usage
      console.log(`[TMDB] Fetching popular movies page: ${page}`);
      const response = await apiClient.get<TMDBMovieListResponse>(
        `/movie/popular?page=${page}`,
        { cacheTime: 3600 }, // 1 hour in seconds
      );
      console.log(`[TMDB] ✅ Popular movies fetched for page: ${page}`);

      return {
        movies: response.data.results.map(mapTMDBMovieToMovie),
        page: response.data.page,
        totalPages: response.data.total_pages,
        totalResults: response.data.total_results,
      };
    },

    async getMovieDetails(movieId: MovieId): Promise<MovieDetails> {
      // Cache for 7 days - movie details are immutable
      console.log(`[TMDB] Fetching movie details for ID: ${movieId}`);
      const response = await apiClient.get<TMDBMovieDetails>(
        `/movie/${movieId}`,
        { cacheTime: 604800 }, // 7 days in seconds
      );
      console.log(`[TMDB] ✅ Movie details fetched for ID: ${movieId}`);
      return mapTMDBMovieDetailsToMovieDetails(response.data);
    },

    async searchMovies(query: string, page: number): Promise<MovieListResult> {
      // Cache for 1 day - search results rarely change (new movies are infrequent)
      console.log(`[TMDB] Searching movies: "${query}" (page ${page})`);
      const response = await apiClient.get<TMDBMovieListResponse>(
        `/search/movie?query=${encodeURIComponent(query)}&page=${page}`,
        { cacheTime: 86400 }, // 1 day in seconds
      );
      console.log(
        `[TMDB] ✅ Search completed: "${query}" (${response.data.total_results} results)`,
      );

      return {
        movies: response.data.results.map(mapTMDBMovieToMovie),
        page: response.data.page,
        totalPages: response.data.total_pages,
        totalResults: response.data.total_results,
      };
    },
  };
}
