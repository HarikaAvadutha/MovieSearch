import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import SearchPage from "./pages/SearchPage";
import FavoritesPage from "./pages/FavoritesPage";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-red-600">🎬 Movie App</h1>
        <div className="flex gap-4">
          <Link
            to="/"
            className="text-gray-700 font-semibold hover:text-red-600 transition"
          >
            Search
          </Link>
          <Link
            to="/favorites"
            className="text-gray-700 font-semibold hover:text-red-600 transition"
          >
            Favorites
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
