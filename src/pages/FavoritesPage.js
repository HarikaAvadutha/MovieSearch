import React, { useContext, useState } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import ConfirmDialog from "../components/ConfirmDialog";

function FavoritesPage() {
  const { favorites, toggleFavorite, clearFavorites } = useContext(FavoritesContext);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [confirmType, setConfirmType] = useState(null);
  const [movieToRemove, setMovieToRemove] = useState(null);

  const handleConfirm = () => {
    if (confirmType === "removeOne" && movieToRemove) {
      toggleFavorite(movieToRemove, () => setSelectedMovie(movieToRemove.imdbID));
      setMovieToRemove(null);
    } else if (confirmType === "clearAll") {
      clearFavorites();
    }
    setConfirmType(null);
  };

  const handleCancel = () => {
    setConfirmType(null);
    setMovieToRemove(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">My Favorites</h2>
        {favorites.length > 0 && (
          <button
            onClick={() => setConfirmType("clearAll")}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Clear All
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <p className="text-gray-500">No favorites added yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              isFavorite={true}
              onToggleFavorite={() => {
                setMovieToRemove(movie);
                setConfirmType("removeOne");
              }}
              onSelect={() => setSelectedMovie(movie.imdbID)}
            />
          ))}
        </div>
      )}

      {/* Movie Details Modal */}
      {selectedMovie && <MovieModal imdbID={selectedMovie} onClose={() => setSelectedMovie(null)} />}

      {/* Confirmation Dialog */}
      {confirmType && (
        <ConfirmDialog
          title={confirmType === "clearAll" ? "Clear All Favorites" : "Remove Favorite"}
          message={
            confirmType === "clearAll"
              ? "Are you sure you want to remove all favorites?"
              : `Are you sure you want to remove "${movieToRemove.Title}" from favorites?`
          }
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default FavoritesPage;
