import React, { useState, useEffect } from "react";
import axios from "axios";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

function MovieModal({ imdbID, onClose }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get("https://www.omdbapi.com/", {
          params: { apikey: API_KEY, i: imdbID, plot: "full" },
        });
        if (res.data.Response === "True") setMovie(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMovie();
  }, [imdbID]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full p-6 relative overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-700 font-bold text-xl hover:text-red-600 transition"
        >
          &times;
        </button>
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x445?text=No+Image"}
            alt={movie.Title}
            className="w-full md:w-64 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2">{movie.Title}</h2>
            <p className="text-gray-500 mb-4">{movie.Year} | {movie.Genre} | {movie.Runtime}</p>
            <p className="mb-4">{movie.Plot}</p>
            <p className="text-sm text-gray-600">Director: {movie.Director}</p>
            <p className="text-sm text-gray-600">Actors: {movie.Actors}</p>
            <p className="text-sm text-gray-600">IMDB Rating: {movie.imdbRating}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
