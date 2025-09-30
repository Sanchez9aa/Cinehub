"use client";

import React, { useEffect, useState } from "react";
import { searchMovies } from "@/app/actions/movies";
import type { MovieListDTO } from "@/application/dto/MovieListDTO";
import { MovieGrid } from "@/presentation/components/movieGrid/MovieGrid";
import { SearchBar } from "@/presentation/components/search/SearchBar";
import { useDebounce } from "@/presentation/hooks/useDebounce";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<MovieListDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, 500);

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

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Search Movies
          </h1>
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Loading State */}
        {loading && (
          <div
            className="flex justify-center items-center py-12"
            aria-live="polite"
          >
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
            <span className="sr-only">Searching for movies...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="bg-red-100 dark:bg-red-900/20 border border-red-400 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded relative mb-6"
          >
            <span className="sr-only">Error: </span>
            <strong className="font-bold">Oops! </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* Empty State - No Query */}
        {!query && !loading && (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-24 w-24 text-gray-400 dark:text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <h2 className="mt-4 text-lg font-medium text-gray-900 dark:text-gray-100">
              Start searching
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Type a movie title to find what you're looking for
            </p>
          </div>
        )}

        {/* Empty State - No Results */}
        {query &&
          !loading &&
          !error &&
          results &&
          results.movies.length === 0 && (
            <div className="text-center py-12">
              <svg
                className="mx-auto h-24 w-24 text-gray-400 dark:text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h2 className="mt-4 text-lg font-medium text-gray-900 dark:text-gray-100">
                No movies found
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                We couldn't find any movies matching "{query}". Try a different
                search term.
              </p>
            </div>
          )}

        {/* Results */}
        {results && results.movies.length > 0 && !loading && (
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Found {results.totalResults} result
              {results.totalResults !== 1 ? "s" : ""} for "{query}"
            </p>
            <MovieGrid movies={results.movies} />
          </div>
        )}
      </div>
    </main>
  );
}
