import express from "express";
import {
  getArtistSummary,
  getArtistTopSongs,
  getArtistFollowersGraph,
} from "../controllers/analytics.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Statistics overview
router.get(
  "/artist/:artistId/summary",
  requireAuth(["artist"]),
  getArtistSummary
);

// Top songs by listening count
router.get(
  "/artist/:artistId/top-songs",
  requireAuth(["artist"]),
  getArtistTopSongs
);

// Followers growth chart
router.get(
  "/artist/:artistId/followers",
  requireAuth(["artist"]),
  getArtistFollowersGraph
);

export default router;
