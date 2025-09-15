// seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import fetch from "node-fetch";
import Movie from "./models/Movie.js";

dotenv.config();

async function getMovieData(title) {
  try {
    const res = await fetch(
      `http://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${process.env.OMDB_KEY}`
    );
    const data = await res.json();

    if (data.Response === "False") {
      console.warn(`❌ Movie not found in OMDb: ${title}`);
      return {
        title,
        synopsis: "Synopsis not available",
        posterUrl: "/placeholder.jpg",
        director: "Unknown",
        releaseYear: null,
        cast: [],
        genre: [],
        averageRating: (Math.random() * (5 - 4) + 4).toFixed(1),
      };
    }

    return {
      title: data.Title,
      synopsis: data.Plot !== "N/A" ? data.Plot : "Synopsis not available",
      posterUrl:
        data.Poster && data.Poster !== "N/A"
          ? data.Poster
          : "https://placehold.co/300x450?text=No+Image",
      director: data.Director || "Unknown",
      releaseYear: data.Year || null,
      cast: data.Actors ? data.Actors.split(",").map((a) => a.trim()) : [],
      genre: data.Genre ? data.Genre.split(",").map((g) => g.trim()) : [],
      averageRating: (Math.random() * (5 - 4) + 4).toFixed(1),
    };
  } catch (err) {
    console.error(`Error fetching data for ${title}:`, err);
    return {
      title,
      synopsis: "Error fetching data",
      posterUrl: "https://placehold.co/300x450?text=No+Image",
      director: "Unknown",
      releaseYear: null,
      cast: [],
      genre: [],
      averageRating: (Math.random() * (5 - 4) + 4).toFixed(1),
    };
  }
}

async function seedMovies() {
  await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  console.log("✅ MongoDB Connected");

  await Movie.deleteMany({});
  console.log("🗑️ Old movies cleared");

  // Add more titles here 👇
  const titles = [
    "Inception",
    "The Dark Knight",
    "Interstellar",
    "Avengers: Endgame",
    "The Matrix",
    "Forrest Gump",
    "Fight Club",
    "Pulp Fiction",
    "The Shawshank Redemption",
    "La La Land",
    "Se7en",
    "Memento",
    "The Social Network",
    "Whiplash",
    "The Wolf of Wall Street",
    "The Grand Budapest Hotel",
    "Guardians of the Galaxy",
    "Doctor Strange",
    "Shutter Island",
    "Goodfellas",
    "The Prestige",
    "Mad Max: Fury Road",
    "Dune",
    "Oppenheimer",
  ];

  const movies = await Promise.all(titles.map((title) => getMovieData(title)));

  await Movie.insertMany(movies);
  console.log("🎬 Movies seeded successfully!");

  mongoose.disconnect();
}

seedMovies();
