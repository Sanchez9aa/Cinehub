export type Rating = number;

export function createRating(value: number): Rating {
  // Handle invalid values gracefully (TMDB can return 0 or out-of-range values)
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return 0; // Default to 0 for unrated/invalid movies
  }

  // Clamp value to valid range [0, 10]
  const clamped = Math.max(0, Math.min(10, value));

  return Math.round(clamped * 10) / 10; // Round to 1 decimal place
}

export function isValidRating(value: unknown): value is Rating {
  return (
    typeof value === "number" &&
    value >= 0 &&
    value <= 10 &&
    Number.isFinite(value)
  );
}

export function getRatingDescription(rating: Rating): string {
  if (rating <= 2.0) return "Poor";
  if (rating <= 4.0) return "Fair";
  if (rating <= 6.0) return "Average";
  if (rating <= 8.0) return "Good";
  if (rating <= 9.5) return "Excellent";
  return "Masterpiece";
}
