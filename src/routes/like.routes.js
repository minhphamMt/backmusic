import express from "express";
import {
  likeSong,
  unlikeSong,
  getLikedSongs,
  isSongLiked,
} from "../controllers/like.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/like", requireAuth(), likeSong);
router.post("/unlike", requireAuth(), unlikeSong);
router.get("/liked", requireAuth(), getLikedSongs);
router.get("/liked/:song_id", requireAuth(), isSongLiked);

export default router;
