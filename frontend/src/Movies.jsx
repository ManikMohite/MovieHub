import React, { useState, useEffect } from "react";

// Simple MovieCard component
const MovieCard = ({ movie, onSelectMovie }) => (
  <div
    className="bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:scale-105 transform transition duration-300 cursor-pointer"
    onClick={() => onSelectMovie(movie)}
  >
    <img
      src={movie.posterUrl}
      alt={movie.title}
      className="w-full h-72 object-cover"
      onError={(e) => (e.target.src = "/placeholder.jpg")}
    />
    <div className="p-3">
      <h3 className="text-lg font-semibold truncate">{movie.title}</h3>
      <p className="text-sm text-gray-400">{movie.releaseYear}</p>
    </div>
  </div>
);

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch(() => {
        setError("⚠️ Failed to fetch movies");
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white p-4">
      <h1 className="text-3xl font-bold mb-6">🎬 Movies</h1>

      {loading && <p>Loading movies...</p>}
      {error && <p>{error}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie._id}
            movie={movie}
            onSelectMovie={setSelectedMovie}
          />
        ))}
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 p-6 rounded-lg max-w-lg w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-white text-2xl"
              onClick={() => setSelectedMovie(null)}
            >
              ✖
            </button>
            <img
              src={selectedMovie.posterUrl}
              alt={selectedMovie.title}
              className="w-full h-80 object-cover rounded"
              onError={(e) => (e.target.src = "/placeholder.jpg")}
            />
            <h2 className="text-2xl font-bold mt-4">{selectedMovie.title}</h2>
            <p className="text-sm text-gray-400">
              {selectedMovie.releaseYear} • {selectedMovie.genre.join(", ")}
            </p>
            <p className="mt-3">{selectedMovie.synopsis}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
