"use client";

import React from "react";
import { ErrorBoundary } from "@/presentation/components/error/ErrorBoundary";
import { MovieHero } from "@/presentation/components/movieDetails/MovieHero";
import { MovieOverview } from "@/presentation/components/movieDetails/MovieOverview";
import { MovieSidebar } from "@/presentation/components/movieDetails/MovieSidebar";
import type { MovieDetailsLayoutProps } from "@/presentation/components/movieDetails/types";

export function MovieDetailsLayout({ movie }: MovieDetailsLayoutProps) {
  const releaseYear = new Date(movie.release_date).getFullYear();

  return (
    <ErrorBoundary>
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <MovieHero
          title={movie.title}
          releaseYear={releaseYear}
          tagline={movie.tagline}
          rating={movie.vote_average}
          runtime={movie.runtime}
          genres={movie.genres}
          backdropUrl={
            movie.backdrop_path
              ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
              : undefined
          }
          posterUrl={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : undefined
          }
        />

        {/* Content Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <MovieOverview overview={movie.overview} />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <MovieSidebar
                status={movie.status}
                releaseDate={movie.release_date}
                runtime={movie.runtime}
                budget={movie.budget}
                revenue={movie.revenue}
                voteCount={movie.vote_count}
                genres={movie.genres}
              />
            </div>
          </div>
        </div>
      </main>
    </ErrorBoundary>
  );
}
