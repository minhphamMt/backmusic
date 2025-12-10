import express from "express";
import {
  followArtist,
  unfollowArtist,
  getFollowingArtists,
  getArtistFollowers,
} from "../controllers/follow.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/follow", requireAuth(), followArtist);
router.post("/unfollow", requireAuth(), unfollowArtist);
router.get("/my", requireAuth(), getFollowingArtists);
router.get("/:artist_id", getArtistFollowers);

export default router;
