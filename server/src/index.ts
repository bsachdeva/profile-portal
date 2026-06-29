import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connect } from "../lib/mongodb";
import profilesRouter from "./routes/profiles";
import contactsRouter from "./routes/contacts";

dotenv.config();
const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());
app.use("/api/profiles", profilesRouter);
app.use("/api/contacts", contactsRouter);
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

connect()
  .then(() => app.listen(port, () => console.log(`Profile API running on http://localhost:${port}`)))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
