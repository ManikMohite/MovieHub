import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: "Movie" },
  rating: { type: Number, min: 1, max: 5 },
  reviewText: String,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("Review", reviewSchema);
