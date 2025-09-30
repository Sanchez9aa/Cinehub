import { useEffect, useState } from "react";
import { getMovieDetails } from "@/app/actions/movies";
import type { MovieDetailsDTO } from "@/application/dto/MovieDetailsDTO";

interface UseMovieDetailsState {
  movie: MovieDetailsDTO | null;
  loading: boolean;
  error: string | null;
}

export function useMovieDetails(movieId: string | number | null) {
  const [state, setState] = useState<UseMovieDetailsState>({
    movie: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!movieId) {
      setState({ movie: null, loading: false, error: null });
      return;
    }

    const fetchMovieDetails = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const movie = await getMovieDetails(String(movieId));

        setState({
          movie,
          loading: false,
          error: null,
        });
      } catch (error) {
        setState({
          movie: null,
          loading: false,
          error:
            error instanceof Error ? error.message : "Unknown error occurred",
        });
      }
    };

    fetchMovieDetails();
  }, [movieId]);

  return state;
}
