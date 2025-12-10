import express from "express";
import {
  uploadSong,
  getAllSongs,
  getSongById,
  streamSong,
} from "../controllers/song.controller.js";

import { uploadSong as uploadSongFile } from "../middlewares/upload.middleware.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Artist upload nhạc
router.post(
  "/upload",
  requireAuth(["artist", "admin"]),
  uploadSongFile.single("song"),
  uploadSong
);

// Lấy tất cả bài hát
router.get("/", getAllSongs);

// Lấy chi tiết
router.get("/:id", getSongById);

// Stream nhạc
router.get("/stream/:id", streamSong);

export default router;
