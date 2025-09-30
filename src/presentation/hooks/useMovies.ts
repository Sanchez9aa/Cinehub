import { useEffect, useState } from "react";
import { getPopularMovies } from "@/app/actions/movies";
import type { MovieListDTO } from "@/application/dto/MovieListDTO";

interface UseMoviesState {
  movies: MovieListDTO | null;
  loading: boolean;
  error: string | null;
}

export function useMovies(page: number = 1) {
  const [state, setState] = useState<UseMoviesState>({
    movies: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const movies = await getPopularMovies(page);

        setState({
          movies,
          loading: false,
          error: null,
        });
      } catch (error) {
        setState({
          movies: null,
          loading: false,
          error:
            error instanceof Error ? error.message : "Unknown error occurred",
        });
      }
    };

    fetchMovies();
  }, [page]);

  return state;
}
