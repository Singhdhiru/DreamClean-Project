#!/usr/bin/env node

/**
 * This script prepares the application for production deployment
 * by removing sensitive information from configuration files.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Get the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to the server directory
const serverDir = path.join(__dirname, "..", "packages", "server");

// Path to the .env file
const envPath = path.join(serverDir, ".env");

// Path to the .env.production file
const prodEnvPath = path.join(serverDir, ".env.production");

// Check if .env file exists
if (!fs.existsSync(envPath)) {
  console.error("Error: .env file not found");
  process.exit(1);
}

// Read the .env file
const envContent = fs.readFileSync(envPath, "utf8");

// Replace sensitive information with placeholders
let prodEnvContent = envContent
  .replace(
    /MONGO_URI=.*/g,
    "MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority"
  )
  .replace(/JWT_SECRET=.*/g, "JWT_SECRET=your_secure_jwt_secret_here")
  .replace(/# NODE_ENV=.*/g, "NODE_ENV=production");

// Write the production .env file
fs.writeFileSync(prodEnvPath, prodEnvContent);

console.log("Production environment file created successfully!");
console.log(
  "IMPORTANT: Before deploying, update the production environment with secure values."
);
