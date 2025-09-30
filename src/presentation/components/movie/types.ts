import type { MovieDTO } from "@/application/dto/MovieListDTO";

export interface MovieCardProps {
  movie: MovieDTO;
  onClick?: () => void;
}
