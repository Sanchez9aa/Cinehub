"use client";

import Image from "next/image";
import React from "react";
import type { MovieHeroProps } from "@/presentation/components/movieDetails/types";

export function MovieHero({
  title,
  releaseYear,
  tagline,
  rating,
  runtime,
  genres,
  backdropUrl,
  posterUrl,
}: MovieHeroProps) {
  const backgroundStyle = backdropUrl
    ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(${backdropUrl})`
    : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

  return (
    <div
      className="relative h-96 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: backgroundStyle }}
      data-testid="movie-hero"
    >
      <div className="absolute inset-0 flex items-end">
        <div className="container mx-auto px-4 pb-8">
          <div className="flex flex-col md:flex-row items-start gap-6">
            {/* Movie Poster */}
            <div className="flex-shrink-0 relative w-48 h-72">
              <Image
                src={posterUrl || "/placeholder-movie.jpg"}
                alt={`${title} poster`}
                fill
                className="object-cover rounded-lg shadow-2xl"
                sizes="192px"
              />
            </div>

            {/* Movie Info */}
            <div className="text-white flex-1">
              <h1 className="text-4xl font-bold mb-2">
                {title}
                <span className="text-2xl font-normal ml-2 opacity-80">
                  ({releaseYear})
                </span>
              </h1>

              {tagline && (
                <p className="text-xl italic opacity-90 mb-4">"{tagline}"</p>
              )}

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  <span className="text-yellow-400">⭐</span>
                  <span className="ml-1 font-semibold">{rating}/10</span>
                </div>
                <span>•</span>
                <span>{runtime} min</span>
                {genres.length > 0 && (
                  <>
                    <span>•</span>
                    <span>{genres.map((g) => g.name).join(", ")}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
