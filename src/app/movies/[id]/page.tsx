import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBackdropURL, getMovieDetails, getPopularMovies } from "@/lib/tmdb";
import { MovieDetailsLayout } from "@/presentation/components/movieDetails/MovieDetailsLayout";

interface MoviePageProps {
  params: {
    id: string;
  };
}

// Generate static params for ISR - pre-build popular movies
export async function generateStaticParams() {
  try {
    // Get first 3 pages of popular movies for pre-generation
    const [page1, page2, page3] = await Promise.all([
      getPopularMovies(1),
      getPopularMovies(2),
      getPopularMovies(3),
    ]);

    const allMovies = [...page1.results, ...page2.results, ...page3.results];

    // Return params for static generation
    return allMovies.map((movie) => ({
      id: movie.id.toString(),
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    // Return empty array to fall back to on-demand generation
    return [];
  }
}

// Generate metadata for SEO - runs before page component
export async function generateMetadata({
  params,
}: MoviePageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const movie = await getMovieDetails(resolvedParams.id);

    return {
      title: `${movie.title} (${new Date(movie.release_date).getFullYear()}) | CineHub`,
      description:
        movie.overview ||
        `Watch ${movie.title} and discover more movies on CineHub.`,
      openGraph: {
        title: movie.title,
        description: movie.overview,
        images: movie.backdrop_path
          ? [getBackdropURL(movie.backdrop_path, "w1280")]
          : [],
        type: "video.movie",
      },
      twitter: {
        card: "summary_large_image",
        title: movie.title,
        description: movie.overview,
        images: movie.backdrop_path
          ? [getBackdropURL(movie.backdrop_path, "w1280")]
          : [],
      },
    };
  } catch {
    // Fallback metadata if movie not found
    return {
      title: "Movie Not Found | CineHub",
      description: "The requested movie could not be found.",
    };
  }
}

// Server Component - handles data fetching and rendering
export default async function MoviePage({ params }: MoviePageProps) {
  try {
    // Server-side data fetching with error handling
    const resolvedParams = await params;
    const movie = await getMovieDetails(resolvedParams.id);

    return <MovieDetailsLayout movie={movie} />;
  } catch (error) {
    // Handle cases where movie doesn't exist
    console.error("Error fetching movie details:", error);
    notFound();
  }
}
