"use client";

import React from "react";
import { MovieGenreBadge } from "@/presentation/components/movieDetails/MovieGenreBadge";
import type { MovieSidebarProps } from "@/presentation/components/movieDetails/types";

export function MovieSidebar({
  status,
  releaseDate,
  runtime,
  budget,
  revenue,
  voteCount,
  genres,
}: MovieSidebarProps) {
  return (
    <section
      className="bg-white rounded-lg shadow-md p-6"
      aria-labelledby="movie-details-heading"
    >
      <h3 id="movie-details-heading" className="text-xl font-bold mb-4">
        Movie Details
      </h3>

      <div className="space-y-3">
        <div>
          <span className="font-semibold text-gray-600">Status:</span>
          <span className="ml-2">{status}</span>
        </div>

        <div>
          <span className="font-semibold text-gray-600">Release Date:</span>
          <span className="ml-2">
            {new Date(releaseDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        <div>
          <span className="font-semibold text-gray-600">Runtime:</span>
          <span className="ml-2">{runtime} minutes</span>
        </div>

        {budget > 0 && (
          <div>
            <span className="font-semibold text-gray-600">Budget:</span>
            <span className="ml-2">${budget.toLocaleString("en-US")}</span>
          </div>
        )}

        {revenue > 0 && (
          <div>
            <span className="font-semibold text-gray-600">Revenue:</span>
            <span className="ml-2">${revenue.toLocaleString("en-US")}</span>
          </div>
        )}

        <div>
          <span className="font-semibold text-gray-600">Vote Count:</span>
          <span className="ml-2">{voteCount.toLocaleString("en-US")}</span>
        </div>
      </div>

      {genres.length > 0 && (
        <div className="mt-6">
          <h4 className="font-semibold text-gray-600 mb-2">Genres</h4>
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <MovieGenreBadge key={genre.id} genre={genre} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
