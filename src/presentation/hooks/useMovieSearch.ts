import { useEffect, useState } from "react";
import { searchMovies } from "@/app/actions/movies";
import type { MovieListDTO } from "@/application/dto/MovieListDTO";
import { useDebounce } from "@/presentation/hooks/useDebounce";

interface UseMovieSearchResult {
  query: string;
  results: MovieListDTO | null;
  loading: boolean;
  error: string | null;
  handleSearch: (searchQuery: string) => void;
}

export function useMovieSearch(debounceMs = 500): UseMovieSearchResult {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<MovieListDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, debounceMs);

  useEffect(() => {
    const performSearch = async () => {
      if (!debouncedQuery.trim()) {
        setResults(null);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const searchResults = await searchMovies(debouncedQuery, 1);
        setResults(searchResults);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "An error occurred while searching",
        );
        setResults(null);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [debouncedQuery]);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
  };

  return {
    query,
    results,
    loading,
    error,
    handleSearch,
  };
}
