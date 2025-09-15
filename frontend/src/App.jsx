import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./pages/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MovieModal from "./pages/MovieModal";
import Home from "./pages/Home"; // ✅ Hotstar-style UI
import Movies from "./Movies"; // fallback grid view

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:5000/movies");
      if (!res.ok) throw new Error("Network response was not ok");
      const data = await res.json();
      console.log("🎬 Movies fetched:", data);
      setMovies(data);
    } catch (err) {
      console.error("❌ Error fetching movies:", err);
      setError("Failed to fetch movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 pt-20 sm:pt-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto w-full">
        {/* Loading Spinner */}
        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-700 h-16 w-16"></div>
          </div>
        )}

        {/* Error Handler */}
        {error && (
          <div className="text-center text-red-500 mt-10">
            <p>{error}</p>
            <button
              onClick={fetchMovies}
              className="mt-4 px-4 py-2 bg-red-600 rounded hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        )}

        {/* Routes */}
        {!loading && !error && (
          <Routes>
            <Route
              path="/"
              element={<Home movies={movies} onSelectMovie={setSelectedMovie} />}
            />
            <Route
              path="/movies"
              element={<Movies movies={movies} onSelectMovie={setSelectedMovie} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        )}
      </main>

      {/* Movie Modal (details or player) */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      {/* Loader Style */}
      <style>{`
        .loader {
          border-top-color: #3498db;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;
