import { renderHook, waitFor, act } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach, type Mock } from "vitest";
import { useMovieSearch } from "../useMovieSearch";
import { searchMovies } from "@/app/actions/movies";
import { mockMovieListDTO } from "./fixtures/movieFixtures";

// Mock dependencies
vi.mock("@/app/actions/movies");
vi.mock("@/presentation/hooks/useDebounce", () => ({
  useDebounce: (value: string) => value, // Return value immediately for testing
}));

describe("useMovieSearch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("initializes with default values", () => {
    const { result } = renderHook(() => useMovieSearch());

    expect(result.current.query).toBe("");
    expect(result.current.results).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(typeof result.current.handleSearch).toBe("function");
  });

  it("updates query when handleSearch is called", () => {
    const { result } = renderHook(() => useMovieSearch());

    act(() => {
      result.current.handleSearch("Inception");
    });

    expect(result.current.query).toBe("Inception");
  });

  it("performs search when query is provided", async () => {
    (searchMovies as Mock).mockResolvedValue(mockMovieListDTO);

    const { result } = renderHook(() => useMovieSearch());

    act(() => {
      result.current.handleSearch("Test");
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(searchMovies).toHaveBeenCalledWith("Test", 1);
    expect(result.current.results).toEqual(mockMovieListDTO);
    expect(result.current.error).toBeNull();
  });

  it("sets loading to true while searching", async () => {
    (searchMovies as Mock).mockImplementation(
      () =>
        new Promise((resolve) => {
          setTimeout(() => resolve(mockMovieListDTO), 100);
        }),
    );

    const { result } = renderHook(() => useMovieSearch());

    act(() => {
      result.current.handleSearch("Test");
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(true);
    });
  });

  it("handles search errors", async () => {
    const errorMessage = "Network error";
    (searchMovies as Mock).mockRejectedValue(new Error(errorMessage));

    const { result } = renderHook(() => useMovieSearch());

    act(() => {
      result.current.handleSearch("Test");
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe(errorMessage);
    expect(result.current.results).toBeNull();
  });

  it("handles non-Error exceptions", async () => {
    (searchMovies as Mock).mockRejectedValue("String error");

    const { result } = renderHook(() => useMovieSearch());

    act(() => {
      result.current.handleSearch("Test");
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe("An error occurred while searching");
    expect(result.current.results).toBeNull();
  });

  it("clears results when query is empty", async () => {
    (searchMovies as Mock).mockResolvedValue(mockMovieListDTO);

    const { result } = renderHook(() => useMovieSearch());

    // First search
    act(() => {
      result.current.handleSearch("Test");
    });

    await waitFor(() => {
      expect(result.current.results).toEqual(mockMovieListDTO);
    });

    // Clear search
    act(() => {
      result.current.handleSearch("");
    });

    await waitFor(() => {
      expect(result.current.results).toBeNull();
    });

    expect(result.current.error).toBeNull();
  });

  it("clears results when query is only whitespace", async () => {
    (searchMovies as Mock).mockResolvedValue(mockMovieListDTO);

    const { result } = renderHook(() => useMovieSearch());

    // First search
    act(() => {
      result.current.handleSearch("Test");
    });

    await waitFor(() => {
      expect(result.current.results).toEqual(mockMovieListDTO);
    });

    // Clear with whitespace
    act(() => {
      result.current.handleSearch("   ");
    });

    await waitFor(() => {
      expect(result.current.results).toBeNull();
    });
  });

  it("uses custom debounce delay", () => {
    const customDelay = 1000;
    const { result } = renderHook(() => useMovieSearch(customDelay));

    expect(result.current.query).toBe("");
  });

  it("clears error when starting a new successful search", async () => {
    (searchMovies as Mock)
      .mockRejectedValueOnce(new Error("First error"))
      .mockResolvedValueOnce(mockMovieListDTO);

    const { result } = renderHook(() => useMovieSearch());

    // First search fails
    act(() => {
      result.current.handleSearch("Test1");
    });

    await waitFor(() => {
      expect(result.current.error).toBe("First error");
    });

    // Second search succeeds
    act(() => {
      result.current.handleSearch("Test2");
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBeNull();
    expect(result.current.results).toEqual(mockMovieListDTO);
  });

  it("does not call searchMovies when query is empty", async () => {
    const { result } = renderHook(() => useMovieSearch());

    act(() => {
      result.current.handleSearch("");
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(searchMovies).not.toHaveBeenCalled();
  });
});
