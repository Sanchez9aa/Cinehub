import type { Movie } from "@/types/movie";

interface MovieWithPosterURL extends Movie {
  posterURL?: string;
}

interface MovieCardProps {
  movie: MovieWithPosterURL;
  onClick?: () => void;
}

export type { MovieCardProps };
