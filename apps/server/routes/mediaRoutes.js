import express from "express";

import { getMedia } from "../controllers/mediaController.js";

const router = express.Router();

// Public: images are shown on the website.
router.get("/:id", getMedia);

export default router;
