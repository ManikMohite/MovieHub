import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String, // Hash in production
  profilePicture: String,
  joinDate: { type: Date, default: Date.now },
  watchlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Movie" }]
});

export default mongoose.model("User", userSchema);
