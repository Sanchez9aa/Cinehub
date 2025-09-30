import { ValidationError } from "@/types/api-errors";
import type { MovieDetails, MovieListResponse } from "@/types/movie";

/**
 * Validates movie ID format and range
 */
export function validateMovieId(movieId: string): void {
  // Check for empty or whitespace-only strings
  if (!movieId || movieId.trim() === "") {
    throw new ValidationError("TMDB", "Invalid movie ID: ID cannot be empty");
  }

  // Check if it's a valid positive number
  const id = parseInt(movieId.trim(), 10);
  if (Number.isNaN(id) || id <= 0) {
    throw new ValidationError(
      "TMDB",
      "Invalid movie ID: Must be a positive number",
    );
  }
}

/**
 * Validates page number for TMDB API requests
 * TMDB API supports pages 1-1000
 */
export function validatePageNumber(page: number): void {
  if (Number.isNaN(page) || !Number.isFinite(page) || page < 1 || page > 1000) {
    throw new ValidationError(
      "TMDB",
      "Invalid page number: Must be between 1 and 1000",
    );
  }
}

/**
 * Type guard and validator for MovieListResponse
 */
export function validateMovieListResponse(
  data: unknown,
): asserts data is MovieListResponse {
  if (!data || typeof data !== "object") {
    throw new ValidationError(
      "TMDB",
      "Invalid TMDB response: Response must be an object",
    );
  }

  const response = data as Record<string, unknown>;

  if (!("results" in response)) {
    throw new ValidationError(
      "TMDB",
      'Invalid TMDB response: Missing required field "results"',
    );
  }

  if (!Array.isArray(response.results)) {
    throw new ValidationError(
      "TMDB",
      'Invalid TMDB response: Field "results" must be an array',
    );
  }

  // Additional validation for required fields
  const requiredFields = ["page", "total_pages", "total_results"];
  for (const field of requiredFields) {
    if (!(field in response)) {
      throw new ValidationError(
        "TMDB",
        `Invalid TMDB response: Missing required field "${field}"`,
      );
    }
  }
}

/**
 * Type guard and validator for MovieDetails
 */
export function validateMovieDetails(
  data: unknown,
): asserts data is MovieDetails {
  if (!data || typeof data !== "object") {
    throw new ValidationError(
      "TMDB",
      "Invalid TMDB response: Response must be an object",
    );
  }

  const movie = data as Record<string, unknown>;

  // Check for required fields
  const requiredFields = ["id", "title"];
  for (const field of requiredFields) {
    if (!(field in movie)) {
      throw new ValidationError(
        "TMDB",
        `Invalid TMDB response: Missing required field "${field}"`,
      );
    }
  }

  // Type validation for specific fields
  if (typeof movie.id !== "number") {
    throw new ValidationError(
      "TMDB",
      'Invalid TMDB response: Field "id" must be a number',
    );
  }

  if (typeof movie.title !== "string") {
    throw new ValidationError(
      "TMDB",
      'Invalid TMDB response: Field "title" must be a string',
    );
  }
}

/**
 * Wraps JSON parsing with better error messages
 * @deprecated Use parseJsonSafely from api-error-handler instead
 */
export async function parseJsonSafely<T>(response: Response): Promise<T> {
  try {
    return await response.json();
  } catch (error) {
    console.error("Failed to parse JSON:", error);
    throw new ValidationError("TMDB", "Response is not valid JSON");
  }
}
