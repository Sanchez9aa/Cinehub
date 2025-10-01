import type { MovieDTO, MovieListDTO } from "@/application/dto/MovieListDTO";

/**
 * Mock movie DTOs for testing
 */
export const mockMovieDTO: MovieDTO = {
  id: 550,
  title: "Fight Club",
  overview:
    "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.",
  posterURL: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
  backdropURL: "/fCayJrkfRaCRCTh8GqN30f8oyQF.jpg",
  releaseDate: "1999-10-15",
  rating: 8.4,
  ratingDescription: "Excellent",
  formattedRating: "8.4/10",
  voteCount: 26280,
  genreIds: [18, 53, 35],
  popularity: 61.416,
  adult: false,
  originalLanguage: "en",
  originalTitle: "Fight Club",
  video: false,
};

export const mockMovieDTO2: MovieDTO = {
  id: 155,
  title: "The Dark Knight",
  overview:
    "Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and District Attorney Harvey Dent.",
  posterURL: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  backdropURL: "/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg",
  releaseDate: "2008-07-18",
  rating: 8.5,
  ratingDescription: "Excellent",
  formattedRating: "8.5/10",
  voteCount: 31428,
  genreIds: [18, 28, 80, 53],
  popularity: 123.456,
  adult: false,
  originalLanguage: "en",
  originalTitle: "The Dark Knight",
  video: false,
};

export const mockMovieDTO3: MovieDTO = {
  id: 13,
  title: "Forrest Gump",
  overview:
    "A man with a low IQ has accomplished great things in his life and been present during significant historic events.",
  posterURL: "/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
  backdropURL: "/7c9UVPPiTPltouxRVY6N9uGmltp.jpg",
  releaseDate: "1994-07-06",
  rating: 8.5,
  ratingDescription: "Excellent",
  formattedRating: "8.5/10",
  voteCount: 25853,
  genreIds: [35, 18, 10749],
  popularity: 48.567,
  adult: false,
  originalLanguage: "en",
  originalTitle: "Forrest Gump",
  video: false,
};

/**
 * Mock movie list DTOs for testing
 */
export const mockMovieListDTO: MovieListDTO = {
  movies: [mockMovieDTO],
  totalResults: 1,
  page: 1,
  totalPages: 1,
};

export const mockMovieListDTOMultiple: MovieListDTO = {
  movies: [mockMovieDTO, mockMovieDTO2, mockMovieDTO3],
  totalResults: 3,
  page: 1,
  totalPages: 1,
};

export const mockEmptyMovieListDTO: MovieListDTO = {
  movies: [],
  totalResults: 0,
  page: 1,
  totalPages: 0,
};

export const mockMovieListDTOWithPagination: MovieListDTO = {
  movies: [mockMovieDTO, mockMovieDTO2],
  totalResults: 100,
  page: 1,
  totalPages: 5,
};
