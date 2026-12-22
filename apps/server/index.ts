import cors from "cors";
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
import enquiryRoutes from "./routes/enquiryRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import maidRoutes from "./routes/maidRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import pageRoutes from "./routes/pageRoutes.js";
import sectionRoutes from "./routes/sectionRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";

// Load environment configuration first

const app = express();
const PORT = Number(process.env.PORT) || 4000;
const NODE_ENV = process.env.NODE_ENV || "development";

//* SERVER SETUP
const server = http.createServer(app);
initSocket(server);

//* CONNECTION
if (process.env.NODE_ENV !== "test") {
  connectDB();
}

//* GLOBAL MIDDLEWARE

//* Body parsers
// 300kb leaves room for long edited pages (Privacy Policy, Terms).
// Photos are not JSON: they are read by their own routes.
app.use(express.json({ limit: "300kb" }));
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
  res.send("Heir-Maids API is running");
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
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/pages", pageRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/admin", adminRoutes);

//* HANDLER
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

//* START
if (process.env.NODE_ENV !== "test") {
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running in ${NODE_ENV} mode on port ${PORT}`);
  });
}

export { app, server };
