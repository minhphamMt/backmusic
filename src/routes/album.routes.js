import express from "express";
import {
  createAlbum,
  getAlbumsByArtist,
  getAlbumDetail,
  addSongToAlbum,
  removeSongFromAlbum,
} from "../controllers/album.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Artist creates a new album
router.post("/create", requireAuth(["artist"]), createAlbum);

// Get all albums of an artist
router.get("/artist/:artistId", getAlbumsByArtist);

// Get album detail
router.get("/:id", getAlbumDetail);

// Add song to album
router.post("/add-song", requireAuth(["artist"]), addSongToAlbum);

// Remove song from album
router.post("/remove-song", requireAuth(["artist"]), removeSongFromAlbum);

export default router;
