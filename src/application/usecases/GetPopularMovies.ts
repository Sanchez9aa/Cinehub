import { type MovieListDTO, movieToDTO } from "@/application/dto/MovieListDTO";
import type { ImageRepository } from "@/domain/repositories/ImageRepository";
import type { MovieRepository } from "@/domain/repositories/MovieRepository";
import { getDescriptiveRating } from "@/domain/services/MovieRatingService";

export interface GetPopularMoviesUseCase {
  execute(page: number): Promise<MovieListDTO>;
}

export function createGetPopularMoviesUseCase(
  movieRepository: MovieRepository,
  imageRepository: ImageRepository,
): GetPopularMoviesUseCase {
  return {
    async execute(page: number): Promise<MovieListDTO> {
      if (page < 1) {
        throw new Error("Page must be greater than 0");
      }

      const result = await movieRepository.getPopularMovies(page);

      const moviesDTO = result.movies.map((movie) => {
        const posterURL = imageRepository.getPosterURL(
          movie.posterPath,
          "w300",
        );
        const backdropURL = imageRepository.getBackdropURL(
          movie.backdropPath,
          "w1280",
        );
        const descriptiveRating = getDescriptiveRating(movie.rating);

        const dto = movieToDTO(movie, posterURL, backdropURL);
        dto.ratingDescription = descriptiveRating.description;
        dto.formattedRating = descriptiveRating.formatted;

        return dto;
      });

      return {
        movies: moviesDTO,
        page: result.page,
        totalPages: result.totalPages,
        totalResults: result.totalResults,
      };
    },
  };
}
