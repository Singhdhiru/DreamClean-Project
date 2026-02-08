// *Core
// *Security & Utils
import cors from "cors";
import dotenv from "dotenv";
import express, { type Request, type Response } from "express";
import http from "http";

import { corsOptions } from "./config/Cors.js";
//* App modules
import connectDB from "./config/Db.js";
//*  ENV SETUP
import "./config/env.js";
import { initSocket } from "./config/socket.js";
import adminRoutes from "./routes/adminRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import maidRoutes from "./routes/maidRoutes.js";

// Load environment configuration first

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

//* SERVER SETUP
const server = http.createServer(app);
initSocket(server);

//* CONNECTION
if (process.env.NODE_ENV !== 'test') {
  connectDB();
}

//* GLOBAL MIDDLEWARE

//* Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//* CORS (environment based)
app.use(
  cors(
    NODE_ENV === "production"
      ? corsOptions
      : {
          origin: true, // reflect request origin
          methods: ["GET", "POST", "PUT", "DELETE"],
          allowedHeaders: ["Content-Type", "Authorization"],
        }
  )
);

//* HEALTH CHECK
app.get("/", (_req: Request, res: Response) => {
  res.send("Heir-Maids API is running 🚀 - UPDATED VERSION 123");
});

app.get("/test/hello", (_req: Request, res: Response) => {
  res.json({ message: "Hello from server!" });
});

app.get("/test/admin", (_req: Request, res: Response) => {
  res.json({ message: "Admin test route works!" });
});

//* ROUTES
app.use("/api/maids", maidRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

// Temporary admin routes for testing
app.post("/api/admin/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@heirmaids.com" && password === "HeirMaids@2024") {
    res.json({
      success: true,
      message: "Login successful",
      token: "fake-jwt-token",
      admin: { email, role: "admin" },
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }
});

app.post("/api/admin/register", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@heirmaids.com" && password === "HeirMaids@2024") {
    res.json({
      success: true,
      message: "Admin registered successfully",
      token: "fake-jwt-token",
      admin: { email, role: "admin" },
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Invalid admin credentials",
    });
  }
});

// app.use('/api/admin', adminRoutes)

//* HANDLER
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

//* START
if (process.env.NODE_ENV !== 'test') {
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running in ${NODE_ENV} mode on port ${PORT}`);
  });
}

export { app, server };

