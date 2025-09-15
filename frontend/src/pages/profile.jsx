import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <div className="flex items-center space-x-4 mb-6">
        <img
          src={user.profilePicture || "https://via.placeholder.com/100"}
          alt="Profile"
          className="w-24 h-24 rounded-full border"
        />
        <div>
          <h1 className="text-3xl font-bold">{user.username}</h1>
          <p className="text-gray-500">Joined on {new Date(user.joinDate).toDateString()}</p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-3">🎬 Watchlist</h2>
      <div className="grid grid-cols-3 gap-4">
        {user.watchlist && user.watchlist.length > 0 ? (
          user.watchlist.map(movie => (
            <div key={movie._id} className="border p-3 rounded shadow">
              <img src={movie.posterUrl} alt={movie.title} className="w-full h-48 object-cover rounded" />
              <h3 className="text-lg font-semibold mt-2">{movie.title}</h3>
              <p className="text-sm text-gray-600">{movie.genre.join(", ")}</p>
            </div>
          ))
        ) : (
          <p>No movies in watchlist yet.</p>
        )}
      </div>
    </div>
  );
}

export default Profile;
