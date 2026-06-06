/**
 * Test Setup Utilities
 * Handles database connection and common setup tasks
 */

import connectDB from "../../config/Db.js";

export async function setupTestDatabase() {
  // Connect to MongoDB
  await connectDB();
  
  // Wait for connection to stabilize
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  console.log("✅ Test database connected");
}

export async function cleanupTestDatabase() {
  // Add cleanup logic here if needed
  console.log("✅ Test cleanup completed");
}

export function createAuthHeader(token: string) {
  return { Authorization: `Bearer ${token}` };
}
