import { useCallback, useEffect, useRef, useState } from "react";
import { searchMovies } from "@/app/actions/movies";
import type { MovieDTO } from "@/application/dto/MovieListDTO";
import { useDebounce } from "@/presentation/hooks/useDebounce";

interface UseInfiniteMovieSearchResult {
  query: string;
  movies: MovieDTO[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  handleSearch: (searchQuery: string) => void;
  loadMore: () => void;
  totalResults: number;
}

/**
 * Hook for infinite scrolling of movie search results
 * Accumulates search results across multiple pages with debouncing
 *
 * @param debounceMs - Debounce delay in milliseconds (default: 500)
 * @returns State and methods for infinite scroll search
 */
export function useInfiniteMovieSearch(
  debounceMs = 500,
): UseInfiniteMovieSearchResult {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<MovieDTO[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadingRef = useRef(false);

  const debouncedQuery = useDebounce(query, debounceMs);

  const loadMore = useCallback(() => {
    // Use ref to prevent multiple simultaneous requests
    if (loadingRef.current) return;
    if (totalPages > 0 && page >= totalPages) return;
    setPage((p) => p + 1);
  }, [page, totalPages]);

  const handleSearch = useCallback((searchQuery: string) => {
    setQuery(searchQuery);
    setPage(1); // Reset to page 1 on new search
    setMovies([]); // Clear previous results
    setTotalPages(0);
    setTotalResults(0);
  }, []);

  useEffect(() => {
    const performSearch = async () => {
      if (!debouncedQuery.trim()) {
        setMovies([]);
        setError(null);
        setTotalPages(0);
        setTotalResults(0);
        loadingRef.current = false;
        return;
      }

      // Prevent concurrent requests
      if (loadingRef.current) return;

      loadingRef.current = true;
      setLoading(true);
      setError(null);

      try {
        const result = await searchMovies(debouncedQuery, page);

        setMovies((prevMovies) => {
          // On page 1, replace all movies. Otherwise, append new ones
          if (page === 1) {
            return result.movies;
          }

          // Avoid duplicates
          const newMovies = result.movies.filter(
            (movie) => !prevMovies.some((m) => m.id === movie.id),
          );
          return [...prevMovies, ...newMovies];
        });

        setTotalPages(result.totalPages);
        setTotalResults(result.totalResults);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "An error occurred while searching",
        );
        if (page === 1) {
          setMovies([]);
        }
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };

    performSearch();
  }, [debouncedQuery, page]);

  return {
    query,
    movies,
    loading,
    error,
    hasMore: page < totalPages,
    handleSearch,
    loadMore,
    totalResults,
  };
}
