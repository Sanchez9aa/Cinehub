export const tmdbConfig = {
  apiKey: process.env.TMDB_API_KEY || "",
  baseUrl: process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3",
  imageBaseUrl: process.env.TMDB_IMAGE_BASE_URL || "https://image.tmdb.org/t/p",
} as const;
