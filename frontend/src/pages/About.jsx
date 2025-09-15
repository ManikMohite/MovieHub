import { Film, Users, Globe } from "lucide-react";

function About() {
  return (
    <div className="min-h-screen bg-gray-800   flex flex-col items-center p-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-cyan-400 mb-2 flex items-center justify-center gap-2">
          <Film className="w-10 h-10" />
          About MovieHub
        </h1>
        <p className="text-white max-w-2xl mx-auto">
          MovieHub is a modern platform to explore, review, and discuss your favorite movies. 
          Whether you are a casual viewer or a movie enthusiast, our goal is to provide a seamless experience 
          for discovering films and sharing your thoughts.
        </p>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        {/* Feature 1 */}
        <div className="bg-gray-600 p-6 rounded-xl shadow hover:shadow-lg transition text-center flex flex-col items-center">
          <Users className="w-12 h-12 text-blue-500 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Community Driven</h2>
          <p className="text-slate-300">
            Share reviews, discuss movies, and join a community of film lovers.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="bg-gray-600  p-6 rounded-xl shadow hover:shadow-lg transition text-center flex flex-col items-center">
          <Globe className="w-12 h-12 text-blue-500 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Explore Globally</h2>
          <p className="text-slate-300">
            Discover movies from around the world with curated recommendations.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="bg-gray-600  p-6 rounded-xl shadow hover:shadow-lg transition text-center flex flex-col items-center">
          <Film className="w-12 h-12 text-blue-500 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Track Your Favorites</h2>
          <p className="text-slate-300">
            Keep track of movies you've watched and save favorites for easy access.
          </p>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-12 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} MovieHub. All rights reserved.
      </div>
    </div>
  );
}

export default About;
