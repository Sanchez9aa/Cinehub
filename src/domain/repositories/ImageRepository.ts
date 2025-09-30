export type PosterSize = "w154" | "w300" | "w500";
export type BackdropSize = "w780" | "w1280" | "original";

export interface ImageRepository {
  getPosterURL(posterPath: string | null, size?: PosterSize): string;
  getBackdropURL(backdropPath: string | null, size?: BackdropSize): string;
}
