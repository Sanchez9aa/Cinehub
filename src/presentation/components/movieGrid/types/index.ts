import type { Movie } from "@/types/movie";

interface MovieWithPosterURL extends Movie {
  posterURL?: string;
}

interface MovieGridProps {
  movies: MovieWithPosterURL[];
}

export type { MovieGridProps };
