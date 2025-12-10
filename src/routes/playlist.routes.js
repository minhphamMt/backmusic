import express from "express";
import {
  createPlaylist,
  getMyPlaylists,
  getPlaylistById,
  addSongToPlaylist,
  removeSongFromPlaylist,
  deletePlaylist,
} from "../controllers/playlist.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Tạo playlist mới
router.post("/", requireAuth(), createPlaylist);

// Lấy playlist của user hiện tại
router.get("/my", requireAuth(), getMyPlaylists);

// Chi tiết playlist (public: có thể cho bất kỳ ai xem nếu bạn muốn)
// nếu muốn private hoàn toàn thì thêm requireAuth()
router.get("/:id", getPlaylistById);

// Thêm bài hát vào playlist (local hoặc Zing)
router.post("/add-song", requireAuth(), addSongToPlaylist);

// Xóa bài khỏi playlist
router.delete(
  "/:playlistId/song/:songId",
  requireAuth(),
  removeSongFromPlaylist
);

// Xóa playlist
router.delete("/:id", requireAuth(), deletePlaylist);

export default router;
