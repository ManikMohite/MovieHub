import React from "react";

const MovieRow = ({ title, movies, onSelectMovie }) => (
  <div className="mb-8">
    <h2 className="text-xl font-bold mb-3">{title}</h2>
    <div className="flex overflow-x-scroll scrollbar-hide space-x-4">
      {movies.map((movie) => (
        <div
          key={movie._id}
          className="min-w-[150px] bg-gray-900 rounded-lg overflow-hidden shadow-md cursor-pointer hover:scale-105 transform transition"
          onClick={() => onSelectMovie(movie)}
        >
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-52 object-cover"
            onError={(e) => (e.target.src = "/placeholder.jpg")}
          />
          <p className="text-sm text-center p-2 truncate">{movie.title}</p>
        </div>
      ))}
    </div>
  </div>
);

function Home({ movies, loading, error, onSelectMovie }) {
  if (loading) return <p className="text-gray-400">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  // Pick featured movie (first one)
  const featuredMovie = movies[0];

  // Group movies by genre
  const groupByGenre = (genre) =>
    movies.filter((m) => m.genre.includes(genre));

  return (
    <div className="text-white">
      {/* Featured Banner */}
      {featuredMovie && (
        <div className="relative w-full h-[70vh] mb-10">
          <img
            src={featuredMovie.posterUrl}
            alt={featuredMovie.title}
            className="w-full h-full object-cover rounded-lg opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6">
            <h1 className="text-4xl font-bold mb-2">{featuredMovie.title}</h1>
            <p className="max-w-lg text-gray-300 mb-4">{featuredMovie.synopsis}</p>
            <button
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-semibold w-fit"
              onClick={() => onSelectMovie(featuredMovie)}
            >
              ▶ Play
            </button>
          </div>
        </div>
      )}

      {/* Movie Rows */}
      <MovieRow title="Action Movies" movies={groupByGenre("Action")} onSelectMovie={onSelectMovie} />
      <MovieRow title="Sci-Fi Movies" movies={groupByGenre("Sci-Fi")} onSelectMovie={onSelectMovie} />
      <MovieRow title="Drama Movies" movies={groupByGenre("Drama")} onSelectMovie={onSelectMovie} />
      <MovieRow title="Romance Movies" movies={groupByGenre("Romance")} onSelectMovie={onSelectMovie} />
      <MovieRow title="Thriller Movies" movies={groupByGenre("Thriller")} onSelectMovie={onSelectMovie} />
    </div>
  );
}

export default Home;
