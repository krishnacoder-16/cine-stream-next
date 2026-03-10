"use client";

import { useFavoritesContext } from "../../context/FavoritesContext";
import MovieGrid from "../../components/MovieGrid";
import Navbar from "../../components/Navbar";
import { useRouter } from "next/navigation";

const FavoritesPage = () => {
  const { favorites } = useFavoritesContext();
  const router = useRouter();

  const handleSearch = (newQuery) => {
    if (newQuery.trim() !== "") {
      router.push("/");
    }
  };

  return (
    <div className="bg-black min-h-screen pb-10">
      <Navbar onSearch={handleSearch} />
      
      <h2 className="text-white text-3xl font-bold px-10 mt-6">
        My Favorites
      </h2>

      {favorites.length > 0 ? (
        <MovieGrid movies={favorites} />
      ) : (
        <div className="flex flex-col items-center justify-center h-64 text-gray-400 mt-10">
          <p className="text-2xl mb-4 text-white">No favorites yet!</p>
          <p>Explore movies and click the heart icon to add them here.</p>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
