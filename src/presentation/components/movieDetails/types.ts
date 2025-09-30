import type { Genre, MovieDetails } from "@/types/movie";

export interface MovieGenreBadgeProps {
  genre: Genre;
}

export interface MovieHeroProps {
  title: string;
  releaseYear: number;
  tagline?: string;
  rating: number;
  runtime: number;
  genres: Genre[];
  backdropUrl?: string;
  posterUrl?: string;
}

export interface MovieInfoProps {
  title: string;
  releaseYear: number;
  tagline?: string;
  rating: number;
  runtime: number;
  genres: Genre[];
}

export interface MovieSidebarProps {
  status: string;
  releaseDate: string;
  runtime: number;
  budget: number;
  revenue: number;
  voteCount: number;
  genres: Genre[];
}

export interface MovieDetailsLayoutProps {
  movie: MovieDetails;
}
