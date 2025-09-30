"use client";

import { useRouter } from "next/navigation";
import React from "react";
import type { MovieDTO } from "@/application/dto/MovieListDTO";
import { MovieCard } from "@/presentation/components/movie/MovieCard";
import type { MovieGridProps } from "@/presentation/components/movieGrid/types";

export function MovieGrid({ movies }: MovieGridProps) {
  const router = useRouter();

  const handleMovieClick = (movie: MovieDTO) => {
    router.push(`/movies/${movie.id}`);
  };

  if (movies.length === 0) {
    return <p className="text-center col-span-full">No movies available</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {movies.map((movie) => (
        <div key={movie.id} data-testid="movie-card">
          <MovieCard movie={movie} onClick={() => handleMovieClick(movie)} />
        </div>
      ))}
    </div>
  );
}
