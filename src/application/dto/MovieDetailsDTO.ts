import type {
  Genre,
  MovieDetails,
  ProductionCountry,
  SpokenLanguage,
} from "@/domain/entities/Movie";

export interface MovieDetailsDTO {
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
  genres: Genre[];
  runtime: number;
  budget: number;
  revenue: number;
  productionCountries: ProductionCountry[];
  spokenLanguages: SpokenLanguage[];
  status: string;
  tagline: string;
  popularity: number;
  adult: boolean;
  originalLanguage: string;
  originalTitle: string;
  video: boolean;
}

export function movieDetailsToDTO(
  movieDetails: MovieDetails,
  posterURL: string,
  backdropURL: string,
  ratingDescription: string,
  formattedRating: string,
): MovieDetailsDTO {
  return {
    id: movieDetails.id,
    title: movieDetails.title,
    overview: movieDetails.overview,
    posterURL,
    backdropURL,
    releaseDate: movieDetails.releaseDate,
    rating: movieDetails.rating,
    ratingDescription,
    formattedRating,
    voteCount: movieDetails.voteCount,
    genres: movieDetails.genres,
    runtime: movieDetails.runtime,
    budget: movieDetails.budget,
    revenue: movieDetails.revenue,
    productionCountries: movieDetails.productionCountries,
    spokenLanguages: movieDetails.spokenLanguages,
    status: movieDetails.status,
    tagline: movieDetails.tagline,
    popularity: movieDetails.popularity,
    adult: movieDetails.adult,
    originalLanguage: movieDetails.originalLanguage,
    originalTitle: movieDetails.originalTitle,
    video: movieDetails.video,
  };
}
