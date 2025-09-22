import React, { createContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import FavoriteToast from "../components/FavoriteToast";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (movie, onClick) => {
    setFavorites((prev) => [...prev, movie]);
    toast.custom((t) => <FavoriteToast type="add" movie={movie} onClick={onClick} />, { duration: 2500 });
  };

  const removeFavorite = (movie) => {
    setFavorites((prev) => prev.filter((f) => f.imdbID !== movie.imdbID));
    const undo = () => setFavorites((prev) => [...prev, movie]);
    toast.custom((t) => <FavoriteToast type="remove" movie={movie} onUndo={undo} />, { duration: 4000 });
  };

  const clearFavorites = () => {
    if (!favorites.length) return;
    const removedFavorites = [...favorites];
    setFavorites([]);
    localStorage.removeItem("favorites");
    const undo = () => {
      setFavorites(removedFavorites);
      localStorage.setItem("favorites", JSON.stringify(removedFavorites));
    };
    toast.custom((t) => <FavoriteToast type="clearAll" onUndo={undo} />, { duration: 5000 });
  };

  const toggleFavorite = (movie, onClick) => {
    const exists = favorites.find((f) => f.imdbID === movie.imdbID);
    if (exists) removeFavorite(movie);
    else addFavorite(movie, onClick);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
};
