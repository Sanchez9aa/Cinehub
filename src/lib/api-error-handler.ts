/**
 * Generic API error handler
 * Provides reusable error handling logic for any external API integration
 */

import {
  AuthenticationError,
  ExternalApiError,
  NetworkError,
  ParseError,
  RateLimitError,
  ResourceNotFoundError,
  ServerError,
  TimeoutError,
} from "@/types/api-errors";

/**
 * Context information for error handling
 */
export interface ErrorContext {
  resourceType?: string;
  resourceId?: string;
  retryAfter?: number;
}

/**
 * Generic error handler for external API requests
 * Converts various error types into structured, service-specific errors
 */
export function handleApiError(
  error: unknown,
  serviceName: string,
  context?: ErrorContext,
): never {
  // Handle DOMException timeouts first (most specific)
  if (error instanceof DOMException && error.name === "AbortError") {
    throw new TimeoutError(serviceName);
  }

  // Handle standard Error objects
  if (error instanceof Error) {
    // Timeout errors - make pattern matching more flexible
    if (
      error.message.toLowerCase().includes("timeout") ||
      error.message.includes("Request timeout") ||
      error.message.includes("request timeout") ||
      error.name === "AbortError"
    ) {
      throw new TimeoutError(serviceName);
    }

    // Network errors (CORS, DNS, connection issues)
    if (
      error.message.includes("Network") ||
      error.message.includes("network") ||
      error.message.includes("Failed to fetch") ||
      error.message.includes("Connection reset") ||
      error.message.includes("NetworkError") ||
      (error instanceof TypeError &&
        (error.message.includes("Failed to fetch") ||
          error.message.includes("NetworkError")))
    ) {
      throw new NetworkError(serviceName, error);
    }

    // JSON parsing errors
    if (
      error.name === "SyntaxError" ||
      error.message.includes("JSON") ||
      error.message.includes("Unexpected token") ||
      error.message.includes("Unexpected end")
    ) {
      throw new ParseError(serviceName, error);
    }
  }

  // Handle HTTP response errors
  if (typeof error === "object" && error !== null && "status" in error) {
    const status = (error as { status: number }).status;

    switch (status) {
      case 401:
      case 403:
        throw new AuthenticationError(serviceName);

      case 404:
        if (context?.resourceType && context?.resourceId) {
          throw new ResourceNotFoundError(
            serviceName,
            context.resourceType,
            context.resourceId,
          );
        }
        throw new ResourceNotFoundError(serviceName, "resource", "unknown");

      case 429:
        throw new RateLimitError(serviceName, context?.retryAfter);

      case 500:
      case 502:
      case 503:
      case 504:
        throw new ServerError(serviceName, status);

      default: {
        // Use a concrete implementation instead of abstract class
        class GenericApiError extends ExternalApiError {}
        throw new GenericApiError(
          serviceName,
          `${serviceName} API error: HTTP ${status}`,
          status,
        );
      }
    }
  }

  // Fallback for unknown errors
  const message =
    error instanceof Error ? error.message : "Unknown error occurred";
  class GenericApiError extends ExternalApiError {}
  throw new GenericApiError(
    serviceName,
    `${serviceName} API error: ${message}`,
  );
}

/**
 * Enhanced fetch wrapper with timeout and error handling
 * Generic version that works with any API service
 */
export async function fetchWithApiErrorHandling(
  url: string,
  options: RequestInit,
  serviceName: string,
  timeout: number = 5000,
  context?: ErrorContext,
): Promise<Response> {
  try {
    // Add timeout to fetch request
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      handleApiError({ status: response.status }, serviceName, context);
    }

    return response;
  } catch (error) {
    handleApiError(error, serviceName, context);
  }
}

/**
 * Safe JSON parsing with service-specific error handling
 */
export async function parseApiJsonSafely<T>(
  response: Response,
  serviceName: string,
): Promise<T> {
  try {
    return await response.json();
  } catch (error) {
    throw new ParseError(serviceName, error as Error);
  }
}
