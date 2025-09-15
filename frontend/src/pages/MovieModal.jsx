import { X } from "lucide-react";

function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg max-w-lg w-full p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <X size={24} />
        </button>

        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-80 object-cover rounded-lg mb-4"
        />
        <h2 className="text-2xl font-bold mb-2">{movie.title}</h2>
        <p className="text-sm text-gray-500 mb-2">
          {movie.genre?.join(", ")}
        </p>
        <p className="text-gray-700">{movie.description || "No description available."}</p>
      </div>
    </div>
  );
}

export default MovieModal;
