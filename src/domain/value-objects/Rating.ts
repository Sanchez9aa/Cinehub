export type Rating = number;

export function createRating(value: number): Rating {
  if (
    Number.isNaN(value) ||
    !Number.isFinite(value) ||
    value < 0 ||
    value > 10
  ) {
    throw new Error("Rating must be a number between 0 and 10");
  }

  return Math.round(value * 10) / 10; // Round to 1 decimal place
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
