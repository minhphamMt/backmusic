import express from "express";
import {
  createArtist,
  getArtists,
  getArtistById,
  getArtistSongs,
  updateArtist,
} from "../controllers/artist.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";
import { uploadImage } from "../middlewares/upload.middleware.js";

const router = express.Router();

/**
 * ADMIN tạo artist (VD: map user thành artist, hoặc tạo nghệ sĩ hệ thống)
 */
router.post(
  "/",
  requireAuth(["admin"]),
  uploadImage.single("avatar"),
  createArtist
);

/**
 * Danh sách nghệ sĩ (public)
 */
router.get("/", getArtists);

/**
 * Chi tiết 1 nghệ sĩ
 */
router.get("/:id", getArtistById);

/**
 * Lấy danh sách bài hát của 1 nghệ sĩ
 */
router.get("/:id/songs", getArtistSongs);

/**
 * Cập nhật thông tin nghệ sĩ
 * - Admin: sửa tất cả
 * - Artist: chỉ sửa profile của chính mình (đã check trong controller)
 */
router.put(
  "/:id",
  requireAuth(["admin", "artist"]),
  uploadImage.single("avatar"),
  updateArtist
);

export default router;
