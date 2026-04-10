import dotenv from "dotenv";
console.log("Step 1: Starting server file...");

dotenv.config();
console.log("Step 2: Environment variables loaded");

import express from "express";
import cors from "cors";
import morgan from "morgan";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";

console.log("Step 3: Imports completed");

const app = express();
console.log("Step 4: Express app initialized");

// Connect DB
console.log("Step 5: Connecting to database...");
connectDB();
console.log("Step 6: Database function called");

// Middlewares
app.use(cors());
console.log("Step 7: CORS middleware added");

app.use(express.json());
console.log("Step 8: JSON middleware added");

app.use(morgan("dev"));
console.log("Step 9: Morgan logger added");

// Routes
app.use("/api/auth", authRoutes);
console.log("Step 10: Routes added");

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Step 11: Server running on port ${PORT}`);
});

app.get("/test", (req, res) => {
  console.log("✅ TEST ROUTE HIT");
  res.send("Server working");
});