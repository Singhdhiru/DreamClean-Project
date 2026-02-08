import express from "express";

import {
  getMaids,
  registerMaid,
  updateMaidStatus,
} from "../controllers/maidController.js";

const router = express.Router();

// Route for maid registration (matches client: POST /api/maids/register)
router.post("/register", registerMaid);

// Route to get all maids (admin access)
router.get("/", getMaids);

// Route to update maid status (admin access)
router.put("/:id", updateMaidStatus);

export default router;
