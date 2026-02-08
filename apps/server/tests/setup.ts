import { afterAll, beforeAll } from "bun:test";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

beforeAll(async () => {
  // Ensure we are in a test environment or using a test database if needed
  // For now, we rely on the running server or mock connection
});

afterAll(async () => {
  await mongoose.disconnect();
});
