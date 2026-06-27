import mongoose from "mongoose";
import dotenv from "dotenv";
import { Activity, LeaderboardEntry, Team, User, Workout } from "../models.js";

dotenv.config();

const MONGODB_URI = process.env["MONGODB_URI"] || "mongodb://localhost:27017/octofit_db";

const seedDatabase = async () => {
  console.log("Seed the octofit_db database with test data");

  await mongoose.connect(MONGODB_URI);

  await Promise.all([
    Activity.deleteMany({}),
    LeaderboardEntry.deleteMany({}),
    Team.deleteMany({}),
    User.deleteMany({}),
    Workout.deleteMany({}),
  ]);

  const users = await User.insertMany([
    {
      username: "mona-miles",
      email: "mona.miles@example.com",
      password: "hashed-password-1",
    },
    {
      username: "diego-dash",
      email: "diego.dash@example.com",
      password: "hashed-password-2",
    },
    {
      username: "riley-reps",
      email: "riley.reps@example.com",
      password: "hashed-password-3",
    },
    {
      username: "sam-sprints",
      email: "sam.sprints@example.com",
      password: "hashed-password-4",
    },
  ]);

  await Team.insertMany([
    {
      name: "Cardio Crew",
      members: [users[0]._id, users[1]._id],
    },
    {
      name: "Strength Squad",
      members: [users[2]._id, users[3]._id],
    },
  ]);

  await Activity.insertMany([
    {
      user: users[0]._id,
      type: "Cycling",
      duration: 45,
      date: new Date("2026-06-20T14:00:00Z"),
    },
    {
      user: users[1]._id,
      type: "Trail Run",
      duration: 38,
      date: new Date("2026-06-21T12:30:00Z"),
    },
    {
      user: users[2]._id,
      type: "Strength Training",
      duration: 52,
      date: new Date("2026-06-22T18:15:00Z"),
    },
    {
      user: users[3]._id,
      type: "Rowing",
      duration: 30,
      date: new Date("2026-06-23T11:45:00Z"),
    },
  ]);

  await LeaderboardEntry.insertMany([
    {
      user: users[1]._id,
      points: 1240,
      rank: 1,
    },
    {
      user: users[0]._id,
      points: 1185,
      rank: 2,
    },
    {
      user: users[2]._id,
      points: 1090,
      rank: 3,
    },
    {
      user: users[3]._id,
      points: 980,
      rank: 4,
    },
  ]);

  await Workout.insertMany([
    {
      name: "Tempo Builder",
      description: "Alternating steady runs and short recovery jogs for endurance.",
      difficulty: "Intermediate",
      duration: 35,
    },
    {
      name: "Core Stability Circuit",
      description: "A balanced bodyweight routine focused on planks, bridges, and carries.",
      difficulty: "Beginner",
      duration: 25,
    },
    {
      name: "Power Intervals",
      description: "High-output bike intervals with full recovery between rounds.",
      difficulty: "Advanced",
      duration: 40,
    },
  ]);

  console.log("Seed data inserted for users, teams, activities, leaderboard, and workouts.");
};

seedDatabase()
  .catch((error: unknown) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });