/**
 * Validates if a rating is within the acceptable range (1-10)
 * @param rating - The rating to validate
 * @returns true if valid, false otherwise
 */
export function validateRating(rating: number): boolean {
  if (Number.isNaN(rating) || !Number.isFinite(rating)) {
    return false;
  }

  return rating >= 1 && rating <= 10;
}

/**
 * Calculates the average rating from an array of ratings
 * @param ratings - Array of individual ratings
 * @returns Average rating rounded to one decimal place, or 0 if empty array
 */
export function calculateAverageRating(ratings: number[]): number {
  if (ratings.length === 0) {
    return 0;
  }

  const sum = ratings.reduce((total, rating) => total + rating, 0);
  const average = sum / ratings.length;

  // Round to one decimal place
  return Math.round(average * 10) / 10;
}

/**
 * Returns a descriptive label for a rating based on ranges
 * Rating ranges:
 * 1.0-2.0: Poor
 * 2.1-4.0: Fair
 * 4.1-6.0: Average
 * 6.1-8.0: Good
 * 8.1-9.5: Excellent
 * 9.6-10.0: Masterpiece
 *
 * @param rating - The rating to describe (must be between 1-10)
 * @returns Descriptive string for the rating
 * @throws Error if rating is invalid
 */
export function getRatingDescription(rating: number): string {
  if (!validateRating(rating)) {
    throw new Error("Invalid rating: must be between 1 and 10");
  }

  // Use array of thresholds for cleaner, more maintainable code
  const ratingRanges = [
    { max: 2.0, description: "Poor" },
    { max: 4.0, description: "Fair" },
    { max: 6.0, description: "Average" },
    { max: 8.0, description: "Good" },
    { max: 9.5, description: "Excellent" },
    { max: 10.0, description: "Masterpiece" },
  ];

  for (const range of ratingRanges) {
    if (rating <= range.max) {
      return range.description;
    }
  }

  // This should never happen due to validation, but TypeScript requires it
  throw new Error("Unexpected rating value");
}
