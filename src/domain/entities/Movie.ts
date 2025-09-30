import type { MovieId } from "@/domain/value-objects/MovieId";
import type { Rating } from "@/domain/value-objects/Rating";

export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: MovieId;
  title: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string;
  rating: Rating;
  voteCount: number;
  genreIds: number[];
  popularity: number;
  adult: boolean;
  originalLanguage: string;
  originalTitle: string;
  video: boolean;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number;
  budget: number;
  revenue: number;
  productionCountries: ProductionCountry[];
  spokenLanguages: SpokenLanguage[];
  status: string;
  tagline: string;
}

export interface ProductionCountry {
  iso3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  iso639_1: string;
  name: string;
}
