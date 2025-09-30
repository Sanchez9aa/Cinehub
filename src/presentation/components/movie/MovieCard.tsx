"use client";

import Image from "next/image";
import React from "react";
import type { MovieCardProps } from "@/presentation/components/movie/types";
import { formatReleaseYear } from "@/shared/utils/format";

export function MovieCard({ movie, onClick }: MovieCardProps) {
  const releaseYear = formatReleaseYear(movie.releaseDate);
  const posterUrl = movie.posterURL || "/placeholder-movie.jpg";

  const cardClassName = [
    "bg-white rounded-lg shadow-md hover:shadow-lg cursor-pointer",
    "transition-shadow duration-200 overflow-hidden",
    "w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500",
  ].join(" ");

  return (
    <div className={cardClassName.replace("cursor-pointer", "")}>
      <button
        type="button"
        className="cursor-pointer w-full text-left"
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.();
          }
        }}
        aria-label={`View details for ${movie.title}`}
      >
        <div className="aspect-[2/3] relative">
          <Image
            src={posterUrl}
            alt={movie.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div className="p-4 pb-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {movie.title}
          </h3>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <span className="text-gray-500">{releaseYear || "Unknown"}</span>
            <span className="font-medium text-yellow-600">
              ★ {movie.formattedRating}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
