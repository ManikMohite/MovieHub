import express from "express";
import Movie from "../models/Movie.js";
import Review from "../models/Review.js";

const router = express.Router();

// Get all movies
router.get("/", async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

// Get single movie with reviews
router.get("/:id", async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  const reviews = await Review.find({ movieId: req.params.id }).populate("userId", "username");
  res.json({ movie, reviews });
});

// Add review to a movie
router.post("/:id/reviews", async (req, res) => {
  const { userId, rating, reviewText } = req.body;
  const review = new Review({ userId, movieId: req.params.id, rating, reviewText });
  await review.save();
  res.json(review);
});

export default router;
