import {
  createRating,
  getRatingDescription,
  type Rating,
} from "@/domain/value-objects/Rating";

export function validateRating(rating: number): boolean {
  return (
    !Number.isNaN(rating) &&
    Number.isFinite(rating) &&
    rating >= 0 &&
    rating <= 10
  );
}

export function calculateAverageRating(ratings: number[]): Rating {
  if (ratings.length === 0) {
    return createRating(0);
  }

  const sum = ratings.reduce((total, rating) => total + rating, 0);
  const average = sum / ratings.length;

  return createRating(average);
}

export function formatRating(rating: Rating): string {
  return rating.toFixed(1);
}

export function getDescriptiveRating(rating: Rating): {
  value: Rating;
  description: string;
  formatted: string;
} {
  return {
    value: rating,
    description: getRatingDescription(rating),
    formatted: formatRating(rating),
  };
}
