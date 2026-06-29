import { Router } from "express";
import { ProfileModel } from "../models/Profile";

const router = Router();
const seed = [
  { name: "Bruce Wayne", email: "bruce@wayneenterprises.com", title: "Product Manager", role: "admin", isOnline: true, isPremium: true },
  { name: "Clark Kent", email: "clark@dailyplanet.com", title: "Reporter", role: "vip", isOnline: true, isPremium: false },
  { name: "Diana Prince", email: "diana@themyscira.org", title: "Designer", role: "moderator", isOnline: false, isPremium: true },
];

router.get("/", async (_req, res) => {
  const existing = await ProfileModel.find().lean();
  if (existing.length === 0) {
    await ProfileModel.insertMany(seed);
    return res.json({ profiles: seed });
  }
  res.json({ profiles: existing });
});

export default router;
