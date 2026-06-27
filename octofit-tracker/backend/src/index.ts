import express from "express";
import type { Express, Request, Response } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Activity, LeaderboardEntry, Team, User, Workout } from "./models.js";

dotenv.config();

const app: Express = express();
const PORT = Number(process.env["PORT"] || 8000);
const MONGODB_URI = process.env["MONGODB_URI"] || "mongodb://localhost:27017/octofit_db";
const codespaceName = process.env["CODESPACE_NAME"];
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-${PORT}.app.github.dev`
  : `http://localhost:${PORT}`;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "OK", message: "OctoFit Tracker API is running", apiBaseUrl });
});

app.get("/api/users/", async (_req: Request, res: Response) => {
  const users = await User.find();
  res.json(users);
});

app.get("/api/teams/", async (_req: Request, res: Response) => {
  const teams = await Team.find().populate("members");
  res.json(teams);
});

app.get("/api/activities/", async (_req: Request, res: Response) => {
  const activities = await Activity.find().populate("user");
  res.json(activities);
});

app.get("/api/leaderboard/", async (_req: Request, res: Response) => {
  const leaderboard = await LeaderboardEntry.find().populate("user").sort({ rank: 1 });
  res.json(leaderboard);
});

app.get("/api/workouts/", async (_req: Request, res: Response) => {
  const workouts = await Workout.find();
  res.json(workouts);
});

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

// Start Server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on ${apiBaseUrl}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
};

startServer();
