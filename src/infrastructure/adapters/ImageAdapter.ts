import type {
  BackdropSize,
  ImageRepository,
  PosterSize,
} from "@/domain/repositories/ImageRepository";

export interface ImageAdapterConfig {
  baseURL: string;
}

export function createImageAdapter(
  config: ImageAdapterConfig,
): ImageRepository {
  return {
    getPosterURL(posterPath: string | null, size: PosterSize = "w300"): string {
      if (!posterPath) return "/placeholder-movie.jpg";
      return `${config.baseURL}/${size}${posterPath}`;
    },

    getBackdropURL(
      backdropPath: string | null,
      size: BackdropSize = "w1280",
    ): string {
      if (!backdropPath) return "/placeholder-backdrop.jpg";
      return `${config.baseURL}/${size}${backdropPath}`;
    },
  };
}
