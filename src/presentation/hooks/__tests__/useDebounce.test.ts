import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useDebounce } from "../useDebounce";

describe("useDebounce", () => {
  it("should return initial value immediately", () => {
    const { result } = renderHook(() => useDebounce("test", 500));
    expect(result.current).toBe("test");
  });

  it("should debounce value changes", async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: "initial", delay: 100 },
      },
    );

    expect(result.current).toBe("initial");

    // Update value
    rerender({ value: "updated", delay: 100 });
    expect(result.current).toBe("initial"); // Still old value

    // Wait for debounce to complete
    await waitFor(
      () => {
        expect(result.current).toBe("updated");
      },
      { timeout: 200 },
    );
  });

  it("should cancel previous timeout on rapid changes", async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: "a", delay: 100 },
      },
    );

    // Rapid changes
    rerender({ value: "b", delay: 100 });
    await new Promise((resolve) => setTimeout(resolve, 50));
    rerender({ value: "c", delay: 100 });

    // Should still be initial value
    expect(result.current).toBe("a");

    // Complete the delay and wait for update
    await waitFor(
      () => {
        expect(result.current).toBe("c");
      },
      { timeout: 200 },
    );
  });

  it("should handle different types of values", () => {
    const { result: numberResult } = renderHook(() => useDebounce(123, 500));
    expect(numberResult.current).toBe(123);

    const { result: booleanResult } = renderHook(() => useDebounce(true, 500));
    expect(booleanResult.current).toBe(true);

    const { result: objectResult } = renderHook(() =>
      useDebounce({ key: "value" }, 500),
    );
    expect(objectResult.current).toEqual({ key: "value" });
  });

  it("should cleanup timeout on unmount", () => {
    vi.useFakeTimers();
    const clearTimeoutSpy = vi.spyOn(global, "clearTimeout");

    const { unmount } = renderHook(() => useDebounce("test", 500));
    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    vi.useRealTimers();
  });
});
