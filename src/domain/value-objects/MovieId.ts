export type MovieId = number;

export function createMovieId(value: number | string): MovieId {
  const numericValue = typeof value === "string" ? parseInt(value, 10) : value;

  if (Number.isNaN(numericValue) || numericValue <= 0) {
    throw new Error("MovieId must be a positive integer");
  }

  return numericValue;
}

export function movieIdToString(movieId: MovieId): string {
  return movieId.toString();
}

export function isValidMovieId(value: unknown): value is MovieId {
  return typeof value === "number" && value > 0 && Number.isInteger(value);
}
