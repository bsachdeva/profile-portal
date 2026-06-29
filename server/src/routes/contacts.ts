import { Router } from "express";
import { ContactModel } from "../models/Contact";

const router = Router();

router.post("/", async (req, res) => {
  const { email, message } = req.body;
  if (!email || !message) {
    return res.status(400).json({ error: "Email and message are required." });
  }
  await ContactModel.create({ email, message });
  res.status(201).json({ status: "received" });
});

export default router;
