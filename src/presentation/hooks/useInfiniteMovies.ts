import { useCallback, useEffect, useRef, useState } from "react";
import { getPopularMovies } from "@/app/actions/movies";
import type { MovieDTO } from "@/application/dto/MovieListDTO";

interface UseInfiniteMoviesResult {
  movies: MovieDTO[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  page: number;
  totalPages: number;
}

/**
 * Hook for infinite scrolling of popular movies
 * Accumulates movies across multiple pages
 *
 * @returns State and methods for infinite scroll implementation
 */
export function useInfiniteMovies(): UseInfiniteMoviesResult {
  const [movies, setMovies] = useState<MovieDTO[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadingRef = useRef(false);

  const loadMore = useCallback(() => {
    // Use ref to prevent multiple simultaneous requests
    if (loadingRef.current) return;
    if (totalPages > 0 && page >= totalPages) return;
    setPage((p) => p + 1);
  }, [page, totalPages]);

  useEffect(() => {
    const fetchMovies = async () => {
      // Prevent concurrent requests
      if (loadingRef.current) return;

      loadingRef.current = true;
      setLoading(true);
      setError(null);

      try {
        const result = await getPopularMovies(page);

        setMovies((prevMovies) => {
          // Avoid duplicates by checking if movie already exists
          const newMovies = result.movies.filter(
            (movie) => !prevMovies.some((m) => m.id === movie.id),
          );
          return [...prevMovies, ...newMovies];
        });

        setTotalPages(result.totalPages);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load movies");
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };

    fetchMovies();
  }, [page]);

  return {
    movies,
    loading,
    error,
    hasMore: page < totalPages,
    loadMore,
    page,
    totalPages,
  };
}
