import React from "react";

function MovieCard({ movie, isFavorite, onToggleFavorite, onSelect }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x445?text=No+Image"}
        alt={movie.Title}
        className="w-full h-64 object-cover cursor-pointer"
        onClick={onSelect}
      />
      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-semibold">{movie.Title}</h2>
        <p className="text-gray-500 mb-2">{movie.Year}</p>
        <button
          onClick={onToggleFavorite}
          className={`mt-auto px-3 py-1 rounded-lg font-semibold ${
            isFavorite ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
          } hover:opacity-80 transition`}
        >
          {isFavorite ? "Remove Favorite" : "Add Favorite"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
