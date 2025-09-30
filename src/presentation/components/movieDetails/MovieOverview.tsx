"use client";

import React from "react";

export function MovieOverview({ overview }: { overview: string }) {
  return (
    <section className="mb-8" aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="text-2xl font-bold mb-4">
        Overview
      </h2>
      <p className="text-gray-700 text-lg leading-relaxed">
        {overview || "No overview available for this movie."}
      </p>
    </section>
  );
}
