import type { TMDBConfig } from "@/infrastructure/config/types";

/**
 * Server-only environment validation
 * This function should only be called in Server Components, Server Actions, or API Routes
 */
export function getServerConfig(): TMDBConfig {
  const baseUrl = process.env.TMDB_BASE_URL;
  const imageBaseUrl = process.env.TMDB_IMAGE_BASE_URL;
  const apiKey = process.env.TMDB_API_KEY;

  if (!baseUrl) {
    throw new Error(
      "TMDB_BASE_URL is required. Set it in your .env.local file",
    );
  }

  if (!imageBaseUrl) {
    throw new Error(
      "TMDB_IMAGE_BASE_URL is required. Set it in your .env.local file",
    );
  }

  if (!apiKey) {
    throw new Error(
      "TMDB_API_KEY (Bearer Token) is required. Set it in your .env.local file",
    );
  }

  return {
    baseUrl,
    imageBaseUrl,
    apiKey,
  };
}
