import React, { useState, useEffect, useContext, useRef } from "react";
import axios from "axios";
import { FavoritesContext } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import SortControls from "../components/SortControls";
import SearchBar from "../components/SearchBar";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

function SearchPage() {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [sortBy, setSortBy] = useState("Title"); // Title or Year

  const observer = useRef();

  // Fetch movies
  const fetchMovies = async (q, p = 1) => {
    if (!q) return;
    setLoading(true);
    try {
      const res = await axios.get(`https://www.omdbapi.com/`, {
        params: { apikey: API_KEY, s: q, page: p, type: "movie" },
      });

      if (res.data.Response === "True") {
        setMovies((prev) => (p === 1 ? res.data.Search : [...prev, ...res.data.Search]));
        setTotalResults(parseInt(res.data.totalResults));
      } else {
        setMovies([]);
        setTotalResults(0);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // Search form submit
  const handleSearch = (q) => {
    setQuery(q);
    setPage(1);
    fetchMovies(q, 1);
  };

  // Sort movies
  const sortedMovies = [...movies].sort((a, b) => {
    if (sortBy === "Title") return a.Title.localeCompare(b.Title);
    if (sortBy === "Year") return a.Year.localeCompare(b.Year);
    return 0;
  });

  // Infinite scroll
  const lastMovieElementRef = (node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && movies.length < totalResults) {
        setPage((prev) => prev + 1);
      }
    });
    if (node) observer.current.observe(node);
  };

  useEffect(() => {
    if (page > 1) fetchMovies(query, page);
  }, [page]);

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      <SortControls sortBy={sortBy} setSortBy={setSortBy} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {sortedMovies.map((movie, idx) => {
          const isFavorite = favorites.some((f) => f.imdbID === movie.imdbID);
          if (sortedMovies.length === idx + 1) {
            return (
              <div ref={lastMovieElementRef} key={movie.imdbID}>
                <MovieCard
                  movie={movie}
                  isFavorite={isFavorite}
                  onToggleFavorite={() => toggleFavorite(movie, () => setSelectedMovie(movie.imdbID))}
                  onSelect={() => setSelectedMovie(movie.imdbID)}
                />
              </div>
            );
          } else {
            return (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                isFavorite={isFavorite}
                onToggleFavorite={() => toggleFavorite(movie, () => setSelectedMovie(movie.imdbID))}
                onSelect={() => setSelectedMovie(movie.imdbID)}
              />
            );
          }
        })}
      </div>

      {loading && <p className="mt-4 text-center text-gray-500">Loading...</p>}

      {selectedMovie && <MovieModal imdbID={selectedMovie} onClose={() => setSelectedMovie(null)} />}
    </div>
  );
}

export default SearchPage;
