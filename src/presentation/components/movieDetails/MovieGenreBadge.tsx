"use client";

import React from "react";
import type { MovieGenreBadgeProps } from "@/presentation/components/movieDetails/types";

export function MovieGenreBadge({ genre }: MovieGenreBadgeProps) {
  return (
    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
      {genre.name}
    </span>
  );
}
