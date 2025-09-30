export interface TMDBConfig {
  baseUrl: string;
  imageBaseUrl: string;
  apiKey: string;
}

export interface AppConfig {
  tmdb: TMDBConfig;
}
