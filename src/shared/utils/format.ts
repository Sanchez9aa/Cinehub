export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function formatReleaseYear(releaseDate: string): string {
  if (!releaseDate) return "Unknown";

  try {
    const date = new Date(releaseDate);
    return date.getFullYear().toString();
  } catch {
    return "Unknown";
  }
}
