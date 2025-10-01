"use client";

import { ErrorBoundary } from "@/presentation/components/error/ErrorBoundary";
import { MovieGrid } from "@/presentation/components/movieGrid/MovieGrid";
import { LoadingSpinner } from "@/presentation/components/ui/LoadingSpinner";
import { useInfiniteMovies } from "@/presentation/hooks/useInfiniteMovies";
import { useInfiniteScroll } from "@/presentation/hooks/useInfiniteScroll";

export default function HomePage() {
  const { movies, loading, error, hasMore, loadMore } = useInfiniteMovies();

  const { sentinelRef } = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading: loading,
    rootMargin: "200px", // Load 200px before reaching bottom
  });

  if (error && movies.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400">Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <main>
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
            Popular Movies
          </h2>
          <ErrorBoundary>
            <MovieGrid movies={movies} />

            {/* Sentinel element for infinite scroll */}
            <div ref={sentinelRef} className="h-10" />

            {/* Loading indicator */}
            {loading && <LoadingSpinner message="Loading more movies..." />}

            {/* End of results message */}
            {!loading && !hasMore && movies.length > 0 && (
              <p className="text-center text-gray-500 dark:text-gray-400 mt-8">
                You've reached the end of the list
              </p>
            )}
          </ErrorBoundary>
        </section>
      </main>
    </div>
  );
}
