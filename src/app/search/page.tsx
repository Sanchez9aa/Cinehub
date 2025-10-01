"use client";

import { SearchBar } from "@/presentation/components/search/SearchBar";
import { MovieGrid } from "@/presentation/components/movieGrid/MovieGrid";
import { EmptyState } from "@/presentation/components/ui/EmptyState";
import { ErrorMessage } from "@/presentation/components/ui/ErrorMessage";
import { LoadingSpinner } from "@/presentation/components/ui/LoadingSpinner";
import { useInfiniteMovieSearch } from "@/presentation/hooks/useInfiniteMovieSearch";
import { useInfiniteScroll } from "@/presentation/hooks/useInfiniteScroll";

export default function SearchPage() {
  const {
    query,
    movies,
    loading,
    error,
    handleSearch,
    hasMore,
    loadMore,
    totalResults,
  } = useInfiniteMovieSearch();

  const { sentinelRef } = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading: loading,
    rootMargin: "200px",
  });

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Search Movies
          </h1>
          <SearchBar onSearch={handleSearch} />
        </div>

        {loading && movies.length === 0 && (
          <LoadingSpinner message="Searching for movies..." />
        )}

        {error && <ErrorMessage message={error} />}

        {!query && !loading && (
          <EmptyState
            icon={
              <svg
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
            }
            title="Start searching"
            description="Type a movie title to find what you're looking for"
          />
        )}

        {query && !loading && !error && movies.length === 0 && (
          <EmptyState
            icon={
              <svg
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
            }
            title="No movies found"
            description={`We couldn't find any movies matching "${query}". Try a different search term.`}
          />
        )}

        {movies.length > 0 && (
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Found {totalResults} result
              {totalResults !== 1 ? "s" : ""} for "{query}"
            </p>
            <MovieGrid movies={movies} />

            {/* Sentinel element for infinite scroll */}
            <div ref={sentinelRef} className="h-10" />

            {/* Loading indicator for more results */}
            {loading && <LoadingSpinner message="Loading more results..." />}

            {/* End of results message */}
            {!loading && !hasMore && (
              <p className="text-center text-gray-500 dark:text-gray-400 mt-8">
                You've reached the end of the results
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
