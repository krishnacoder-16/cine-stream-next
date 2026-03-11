import { getPopularMovies } from "../api/tmdb";
import MovieFeed from "../components/MovieFeed";

export default async function Home() {
  // Level 2 (Intermediate requirement)
  // Fetch "Popular Movies" on the server
  let initialMovies = [];
  try {
    const data = await getPopularMovies(1);
    initialMovies = data?.results || [];
  } catch (error) {
    console.error("Failed to fetch popular movies on the server:", error);
  }

  return <MovieFeed initialMovies={initialMovies} />;
}