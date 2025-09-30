import type { Movie } from "@/domain/entities/Movie";

export interface MovieListDTO {
  movies: MovieDTO[];
  page: number;
  totalPages: number;
  totalResults: number;
}

export interface MovieDTO {
  id: number;
  title: string;
  overview: string;
  posterURL: string;
  backdropURL: string;
  releaseDate: string;
  rating: number;
  ratingDescription: string;
  formattedRating: string;
  voteCount: number;
  genreIds: number[];
  popularity: number;
  adult: boolean;
  originalLanguage: string;
  originalTitle: string;
  video: boolean;
}

export function movieToDTO(
  movie: Movie,
  posterURL: string,
  backdropURL: string,
): MovieDTO {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    posterURL,
    backdropURL,
    releaseDate: movie.releaseDate,
    rating: movie.rating,
    ratingDescription: "", // Will be filled by use case
    formattedRating: "", // Will be filled by use case
    voteCount: movie.voteCount,
    genreIds: movie.genreIds,
    popularity: movie.popularity,
    adult: movie.adult,
    originalLanguage: movie.originalLanguage,
    originalTitle: movie.originalTitle,
    video: movie.video,
  };
}
