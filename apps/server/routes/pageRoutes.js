import express from "express";

import {
  getDefaultPage,
  getPage,
  resetPage,
  savePage,
} from "../controllers/pageController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// Public: the website reads the edited text, if any
router.get("/:slug", getPage);

// Admin only
router.get("/:slug/default", adminAuth, getDefaultPage);
router.put("/:slug", adminAuth, savePage);
router.delete("/:slug", adminAuth, resetPage);

export default router;
