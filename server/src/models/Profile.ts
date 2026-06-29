import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  name: String,
  email: String,
  title: String,
  role: String,
  isOnline: Boolean,
  isPremium: Boolean,
});

export const ProfileModel = mongoose.models.Profile || mongoose.model("Profile", profileSchema);
