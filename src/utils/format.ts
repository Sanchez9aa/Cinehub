function formatReleaseYear(releaseDate: string | null): string {
  return releaseDate ? new Date(releaseDate).getFullYear().toString() : "";
}

function formatRating(voteAverage: number): string {
  return voteAverage ? (Math.round(voteAverage * 10) / 10).toString() : "0";
}

export { formatReleaseYear, formatRating };
