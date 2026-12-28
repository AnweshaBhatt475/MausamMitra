import mongoose from "mongoose";

// Schema to store user's favorite cities
const favoriteCitySchema = new mongoose.Schema({
  city: { type: String, required: true, unique: true },
  country: { type: String, default: "" },
  addedAt: { type: Date, default: Date.now },
});

export default mongoose.model("FavoriteCity", favoriteCitySchema);
