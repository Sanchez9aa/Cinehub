"use client";

import { ErrorBoundary } from "@/presentation/components/error/ErrorBoundary";
import { MovieGrid } from "@/presentation/components/movieGrid/MovieGrid";
import { useMovies } from "@/presentation/hooks/useMovies";

export default function HomePage() {
  const { movies, loading, error } = useMovies(1);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Loading movies...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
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
            {movies && <MovieGrid movies={movies.movies} />}
          </ErrorBoundary>
        </section>
      </main>
    </div>
  );
}
