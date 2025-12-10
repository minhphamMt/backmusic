import express from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import {
  saveZingSong,
  playZingSong,
  getZingSongFullInfo,
} from "../controllers/zingIntegration.controller.js";

const router = express.Router();

// Lưu bài Zing vào DB
router.post("/save/:zingId", saveZingSong);

// User play bài Zing -> save + log + return URL
router.post(
  "/play/:zingId",
  requireAuth(["user", "artist", "admin"]),
  playZingSong
);

// Lấy chi tiết bài Zing (DB + Zing)
router.get("/song/:zingId", getZingSongFullInfo);

export default router;
