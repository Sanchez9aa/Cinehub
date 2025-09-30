export interface DomainError {
  message: string;
  code: string;
}

export function createMovieNotFoundError(movieId: number): DomainError {
  return {
    message: `Movie with ID ${movieId} not found`,
    code: "MOVIE_NOT_FOUND",
  };
}

export function createInvalidMovieIdError(value: unknown): DomainError {
  return {
    message: `Invalid movie ID: ${value}`,
    code: "INVALID_MOVIE_ID",
  };
}

export function createInvalidRatingError(value: unknown): DomainError {
  return {
    message: `Invalid rating: ${value}. Must be between 0 and 10`,
    code: "INVALID_RATING",
  };
}

export function createMovieDataError(details: string): DomainError {
  return {
    message: `Movie data error: ${details}`,
    code: "MOVIE_DATA_ERROR",
  };
}
