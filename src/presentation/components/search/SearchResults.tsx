import { MovieDTO } from "@/application/dto/MovieListDTO";
import { MovieGrid } from "@/presentation/components/movieGrid/MovieGrid";

interface SearchResultsProps {
  movies: MovieDTO[];
  totalResults: number;
  query: string;
}

export function SearchResults({
  movies,
  totalResults,
  query,
}: SearchResultsProps) {
  return (
    <div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Found {totalResults} result
        {totalResults !== 1 ? "s" : ""} for "{query}"
      </p>
      <MovieGrid movies={movies} />
    </div>
  );
}
