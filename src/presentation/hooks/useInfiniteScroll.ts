import { useEffect, useRef, useState } from "react";

interface UseInfiniteScrollOptions {
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  threshold?: number; // Intersection threshold (0-1)
  rootMargin?: string; // Margin around root (e.g., "100px")
}

interface UseInfiniteScrollResult {
  sentinelRef: React.RefObject<HTMLDivElement>;
}

/**
 * Hook for implementing infinite scroll using IntersectionObserver
 *
 * @param options - Configuration for infinite scroll behavior
 * @returns Reference to attach to the sentinel element
 *
 * @example
 * ```tsx
 * const { sentinelRef } = useInfiniteScroll({
 *   onLoadMore: () => setPage(p => p + 1),
 *   hasMore: page < totalPages,
 *   isLoading: loading,
 *   rootMargin: "100px", // Load 100px before reaching bottom
 * });
 *
 * return (
 *   <div>
 *     {items.map(item => <Item key={item.id} {...item} />)}
 *     <div ref={sentinelRef} />
 *   </div>
 * );
 * ```
 */
export function useInfiniteScroll({
  onLoadMore,
  hasMore,
  isLoading,
  threshold = 1.0,
  rootMargin = "0px",
}: UseInfiniteScrollOptions): UseInfiniteScrollResult {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const onLoadMoreRef = useRef(onLoadMore);

  // Keep ref updated with latest callback
  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        // Call directly when intersecting, without intermediate state
        if (entry.isIntersecting && hasMore && !isLoading) {
          onLoadMoreRef.current();
        }
      },
      {
        threshold,
        rootMargin,
      },
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, hasMore, isLoading]);

  return {
    sentinelRef,
  };
}
