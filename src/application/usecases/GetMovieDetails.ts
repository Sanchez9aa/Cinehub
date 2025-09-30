import {
  type MovieDetailsDTO,
  movieDetailsToDTO,
} from "@/application/dto/MovieDetailsDTO";
import type { ImageRepository } from "@/domain/repositories/ImageRepository";
import type { MovieRepository } from "@/domain/repositories/MovieRepository";
import { getDescriptiveRating } from "@/domain/services/MovieRatingService";
import { createMovieId, type MovieId } from "@/domain/value-objects/MovieId";

export interface GetMovieDetailsUseCase {
  execute(movieId: string | number): Promise<MovieDetailsDTO>;
}

export function createGetMovieDetailsUseCase(
  movieRepository: MovieRepository,
  imageRepository: ImageRepository,
): GetMovieDetailsUseCase {
  return {
    async execute(movieId: string | number): Promise<MovieDetailsDTO> {
      const validMovieId: MovieId = createMovieId(movieId);

      const movieDetails = await movieRepository.getMovieDetails(validMovieId);

      const posterURL = imageRepository.getPosterURL(
        movieDetails.posterPath,
        "w500",
      );
      const backdropURL = imageRepository.getBackdropURL(
        movieDetails.backdropPath,
        "original",
      );
      const descriptiveRating = getDescriptiveRating(movieDetails.rating);

      return movieDetailsToDTO(
        movieDetails,
        posterURL,
        backdropURL,
        descriptiveRating.description,
        descriptiveRating.formatted,
      );
    },
  };
}
