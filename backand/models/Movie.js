import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: String,
  genre: [String],
  releaseYear: Number,
  director: String,
  cast: [String],
  synopsis: String,
  posterUrl: String,
  averageRating: { type: Number, default: 0 }
});

export default mongoose.model("Movie", movieSchema);
