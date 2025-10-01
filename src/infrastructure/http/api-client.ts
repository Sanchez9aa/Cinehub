import type {
  ApiClientConfig,
  ApiError,
  ApiResponse,
  FetchOptions,
} from "@/infrastructure/http/types";

export function createApiClient(config: ApiClientConfig) {
  async function request<T>(
    endpoint: string,
    options: FetchOptions = {},
  ): Promise<ApiResponse<T>> {
    const url = `${config.baseURL}${endpoint}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.timeout);

    try {
      const { cacheTime, ...restOptions } = options;

      const fetchOptions: RequestInit = {
        ...restOptions,
        headers: {
          ...config.headers,
          ...restOptions.headers,
        },
        signal: controller.signal,
      };

      // Add Next.js cache configuration if cacheTime is provided
      if (cacheTime !== undefined) {
        fetchOptions.next = {
          revalidate: cacheTime,
        };
      }

      console.log(
        `[API Client] 🌐 Calling: ${url}`,
        cacheTime ? `(cache: ${cacheTime}s)` : "(no cache)",
      );
      const response = await fetch(url, fetchOptions);
      console.log(
        `[API Client] ${response.status === 200 ? "✅" : "❌"} Response: ${response.status}`,
      );

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw {
          message: `HTTP ${response.status}: ${response.statusText}`,
          status: response.status,
          code: "HTTP_ERROR",
        } as ApiError;
      }

      const data = await response.json();

      return {
        data,
        status: response.status,
        statusText: response.statusText,
      };
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof DOMException && error.name === "AbortError") {
        throw {
          message: "Request timeout",
          code: "TIMEOUT",
        } as ApiError;
      }

      if (typeof error === "object" && error !== null && "status" in error) {
        throw error as ApiError;
      }

      throw {
        message: error instanceof Error ? error.message : "Unknown error",
        code: "NETWORK_ERROR",
      } as ApiError;
    }
  }

  return {
    get: <T>(endpoint: string, options?: RequestInit) =>
      request<T>(endpoint, { ...options, method: "GET" }),

    post: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
      request<T>(endpoint, {
        ...options,
        method: "POST",
        body: body ? JSON.stringify(body) : undefined,
      }),
  };
}
