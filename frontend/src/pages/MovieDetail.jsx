import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data))
      .catch(err => console.error("Error fetching movie:", err));
  }, [id]);

  if (!movie) return <p className="p-6 text-center">Loading movie details...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/" className="flex items-center text-blue-500 hover:underline mb-4">
        <ArrowLeft className="w-5 h-5 mr-1" /> Back to Movies
      </Link>

      <div className="bg-white border rounded-xl shadow p-6">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-96 object-cover rounded-lg mb-4"
        />
        <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
        <p className="text-gray-500 mb-2">Genre: {movie.genre?.join(", ")}</p>
        <p className="text-gray-700 leading-relaxed">{movie.description}</p>
      </div>
    </div>
  );
}

export default MovieDetail;
