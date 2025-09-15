import express from "express";
import User from "../models/User.js";

const router = express.Router();

// ✅ Get user profile
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("watchlist");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Add movie to watchlist
router.post("/:id/watchlist", async (req, res) => {
  try {
    const { movieId } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (!user.watchlist.includes(movieId)) {
      user.watchlist.push(movieId);
    }
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Remove movie from watchlist
router.delete("/:id/watchlist/:movieId", async (req, res) => {
  try {
    const { id, movieId } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.watchlist = user.watchlist.filter(m => m.toString() !== movieId);
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
