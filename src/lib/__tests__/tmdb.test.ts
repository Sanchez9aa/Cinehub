import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  getBackdropURL,
  getMovieDetails,
  getPopularMovies,
  getPosterURL,
} from "@/lib/tmdb";

// Mock global fetch for error handling tests
const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

describe("TMDB API Client", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe("Error Handling", () => {
    it("should throw specific error for 401 Unauthorized", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
        statusText: "Unauthorized",
      });

      await expect(getPopularMovies()).rejects.toThrow(
        "TMDB API Authentication failed: Invalid API key",
      );
    });

    it("should throw specific error for 404 Not Found", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: "Not Found",
      });

      await expect(getMovieDetails("999999")).rejects.toThrow(
        "Movie not found: ID 999999 does not exist",
      );
    });

    it("should throw specific error for 429 Rate Limit", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 429,
        statusText: "Too Many Requests",
      });

      await expect(getPopularMovies()).rejects.toThrow(
        "TMDB API rate limit exceeded. Please try again later",
      );
    });

    it("should throw specific error for 500 Server Error", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
      });

      await expect(getPopularMovies()).rejects.toThrow(
        "TMDB API server error. Please try again later",
      );
    });

    it("should handle network errors", async () => {
      mockFetch.mockRejectedValueOnce(new Error("Network error"));

      await expect(getPopularMovies()).rejects.toThrow(
        "Network error occurred while fetching from TMDB API",
      );
    });

    it("should handle timeout errors", async () => {
      mockFetch.mockImplementationOnce(
        () =>
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Request timeout")), 100),
          ),
      );

      await expect(getPopularMovies()).rejects.toThrow(
        "Request to TMDB API timed out",
      );
    });
  });

  describe("Request Validation", () => {
    beforeEach(() => {
      vi.resetAllMocks();
      vi.stubGlobal("fetch", mockFetch);
    });

    it("should throw error for invalid movie ID format", async () => {
      await expect(getMovieDetails("")).rejects.toThrow(
        "Invalid movie ID: ID cannot be empty",
      );
      await expect(getMovieDetails("   ")).rejects.toThrow(
        "Invalid movie ID: ID cannot be empty",
      );
      await expect(getMovieDetails("abc")).rejects.toThrow(
        "Invalid movie ID: Must be a positive number",
      );
      await expect(getMovieDetails("-1")).rejects.toThrow(
        "Invalid movie ID: Must be a positive number",
      );
      await expect(getMovieDetails("0")).rejects.toThrow(
        "Invalid movie ID: Must be a positive number",
      );
    });

    it("should throw error for invalid page numbers", async () => {
      await expect(getPopularMovies(0)).rejects.toThrow(
        "Invalid page number: Must be between 1 and 1000",
      );
      await expect(getPopularMovies(-1)).rejects.toThrow(
        "Invalid page number: Must be between 1 and 1000",
      );
      await expect(getPopularMovies(1001)).rejects.toThrow(
        "Invalid page number: Must be between 1 and 1000",
      );
      await expect(getPopularMovies(NaN)).rejects.toThrow(
        "Invalid page number: Must be between 1 and 1000",
      );
    });

    it("should accept valid inputs", async () => {
      // Mock successful response for movie list
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            results: [],
            page: 1,
            total_pages: 100,
            total_results: 1000,
          }),
      });

      // Mock successful response for movie details
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            id: 123,
            title: "Test Movie",
            overview: "Test overview",
          }),
      });

      // Mock for additional calls
      mockFetch.mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            results: [],
            page: 1,
            total_pages: 100,
            total_results: 1000,
          }),
      });

      // These should not throw validation errors
      await expect(getPopularMovies(1)).resolves.toBeDefined();
      await expect(getMovieDetails("123")).resolves.toBeDefined();
      await expect(getPopularMovies(500)).resolves.toBeDefined();
      await expect(getPopularMovies(1000)).resolves.toBeDefined();
    });
  });

  describe("Response Validation", () => {
    beforeEach(() => {
      vi.resetAllMocks();
      vi.stubGlobal("fetch", mockFetch);
    });

    it("should validate movie list response structure", async () => {
      // Mock malformed response
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ invalid: "response" }),
      });

      await expect(getPopularMovies(1)).rejects.toThrow(
        'Invalid TMDB response: Missing required field "results"',
      );
    });

    it("should validate movie details response structure", async () => {
      // Mock malformed response
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ invalid: "response" }),
      });

      await expect(getMovieDetails("123")).rejects.toThrow(
        'Invalid TMDB response: Missing required field "id"',
      );
    });

    it("should handle non-JSON responses", async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.reject(new Error("Invalid JSON")),
      });

      await expect(getPopularMovies(1)).rejects.toThrow(
        "Invalid TMDB response: Response is not valid JSON",
      );
    });
  });

  describe("Edge Cases and Network Failures", () => {
    beforeEach(() => {
      vi.resetAllMocks();
      vi.stubGlobal("fetch", mockFetch);
    });

    it("should handle extremely large movie IDs", async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            id: 999999999,
            title: "Test Movie",
          }),
      });

      await expect(getMovieDetails("999999999")).resolves.toBeDefined();
    });

    it("should handle boundary page numbers correctly", async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            results: [],
            page: 1000,
            total_pages: 1000,
            total_results: 20000,
          }),
      });

      // Should work with boundary values
      await expect(getPopularMovies(1)).resolves.toBeDefined();
      await expect(getPopularMovies(1000)).resolves.toBeDefined();
    });

    it("should handle malformed JSON with trailing commas", async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: () =>
          Promise.reject(new SyntaxError("Unexpected token } in JSON")),
      });

      await expect(getPopularMovies(1)).rejects.toThrow(
        "Invalid TMDB response: Response is not valid JSON",
      );
    });

    it("should handle network timeouts gracefully", async () => {
      // Simulate AbortController timeout
      mockFetch.mockRejectedValue(
        new DOMException("The operation was aborted.", "AbortError"),
      );

      await expect(getPopularMovies(1)).rejects.toThrow(
        "Request to TMDB API timed out",
      );
    });

    it("should handle slow networks (partial responses)", async () => {
      // Simulate network that starts but never completes
      mockFetch.mockImplementation(
        () =>
          new Promise((_, reject) => {
            setTimeout(() => reject(new Error("Connection reset by peer")), 50);
          }),
      );

      await expect(getPopularMovies(1)).rejects.toThrow(
        "Network error occurred while fetching from TMDB API",
      );
    });

    it("should handle CORS errors", async () => {
      mockFetch.mockRejectedValue(new TypeError("Failed to fetch"));

      await expect(getPopularMovies(1)).rejects.toThrow(
        "Network error occurred while fetching from TMDB API",
      );
    });

    it("should handle DNS resolution failures", async () => {
      mockFetch.mockRejectedValue(
        new TypeError("NetworkError when attempting to fetch resource"),
      );

      await expect(getPopularMovies(1)).rejects.toThrow(
        "Network error occurred while fetching from TMDB API",
      );
    });

    it("should handle empty response body", async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: () =>
          Promise.reject(new SyntaxError("Unexpected end of JSON input")),
      });

      await expect(getPopularMovies(1)).rejects.toThrow(
        "Invalid TMDB response: Response is not valid JSON",
      );
    });

    it("should handle response with missing Content-Type", async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        headers: new Headers(),
        json: () =>
          Promise.resolve({
            results: [],
            page: 1,
            total_pages: 1,
            total_results: 0,
          }),
      });

      // Should still work even without proper Content-Type
      await expect(getPopularMovies(1)).resolves.toBeDefined();
    });

    it("should handle unicode characters in movie titles", async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            id: 123,
            title: "🎬 Película con émojis y àccénts 中文",
            overview: "Test with unicode",
          }),
      });

      const result = await getMovieDetails("123");
      expect(result.title).toBe("🎬 Película con émojis y àccénts 中文");
    });

    it("should handle very long movie titles and descriptions", async () => {
      const longTitle = "A".repeat(1000);
      const longOverview = "B".repeat(5000);

      mockFetch.mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            id: 123,
            title: longTitle,
            overview: longOverview,
          }),
      });

      const result = await getMovieDetails("123");
      expect(result.title).toBe(longTitle);
      expect(result.overview).toBe(longOverview);
    });
  });

  describe("URL helpers", () => {
    it("should generate correct poster URL", () => {
      const posterPath = "/abc123.jpg";
      const url = getPosterURL(posterPath, "w300");
      expect(url).toBe("https://image.tmdb.org/t/p/w300/abc123.jpg");
    });

    it("should return placeholder for null poster path", () => {
      const url = getPosterURL(null);
      expect(url).toBe("/placeholder-movie.jpg");
    });

    it("should generate correct backdrop URL", () => {
      const backdropPath = "/xyz789.jpg";
      const url = getBackdropURL(backdropPath, "w1280");
      expect(url).toBe("https://image.tmdb.org/t/p/w1280/xyz789.jpg");
    });

    it("should return placeholder for null backdrop path", () => {
      const url = getBackdropURL(null);
      expect(url).toBe("/placeholder-backdrop.jpg");
    });
  });

  describe("API integration", () => {
    it("should fetch popular movies successfully", async () => {
      // Reset mocks to use real fetch for integration test
      vi.unstubAllGlobals();

      // This is an integration test - requires real API key
      try {
        const result = await getPopularMovies(1);

        expect(result).toHaveProperty("page");
        expect(result).toHaveProperty("results");
        expect(result).toHaveProperty("total_pages");
        expect(result).toHaveProperty("total_results");
        expect(Array.isArray(result.results)).toBe(true);

        if (result.results.length > 0) {
          const movie = result.results[0];
          expect(movie).toHaveProperty("id");
          expect(movie).toHaveProperty("title");
          expect(movie).toHaveProperty("overview");
        }
      } catch (error) {
        // Log the actual error to debug API issues
        console.error("TMDB API Error Details:", error);
        console.log(
          "API Key present:",
          process.env.TMDB_API_KEY ? "Yes" : "No",
        );
        console.log("API Key length:", process.env.TMDB_API_KEY?.length);
        console.log("Base URL:", process.env.TMDB_BASE_URL);

        // Fail the test if we have an API key but it's not working
        if (process.env.TMDB_API_KEY) {
          throw error;
        } else {
          console.log("API test skipped - no TMDB_API_KEY provided");
        }
      }
    }, 10000); // 10 second timeout for API calls
  });
});
