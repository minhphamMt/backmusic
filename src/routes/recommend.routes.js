import express from "express";
import {
  autoNextSong,
  recommendContentBased,
  recommendForUser,
} from "../controllers/recommend.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/auto-next/:songId", requireAuth(), autoNextSong);
router.get("/content/:songId", recommendContentBased);
router.get("/user/:userId", requireAuth(), recommendForUser);

export default router;
