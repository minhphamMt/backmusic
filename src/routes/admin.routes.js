import express from "express";
import {
  getAllUsers,
  updateUserRole,
  banUser,
  deleteUser,
  getAllSongs,
  deleteSong,
  getAllAlbums,
  deleteAlbum,
  getAllArtists,
  deleteArtist,
  getAllReports,
  deleteReport,
} from "../controllers/admin.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

// USER MANAGEMENT
router.get("/users", requireAuth(["admin"]), getAllUsers);
router.put("/users/:id/role", requireAuth(["admin"]), updateUserRole);
router.put("/users/:id/ban", requireAuth(["admin"]), banUser);
router.delete("/users/:id", requireAuth(["admin"]), deleteUser);

// CONTENT MANAGEMENT
router.get("/songs", requireAuth(["admin"]), getAllSongs);
router.delete("/songs/:id", requireAuth(["admin"]), deleteSong);

router.get("/albums", requireAuth(["admin"]), getAllAlbums);
router.delete("/albums/:id", requireAuth(["admin"]), deleteAlbum);

router.get("/artists", requireAuth(["admin"]), getAllArtists);
router.delete("/artists/:id", requireAuth(["admin"]), deleteArtist);

//report
router.get("/reports", requireAuth(["admin"]), getAllReports);
router.delete("/reports/:id", requireAuth(["admin"]), deleteReport);

export default router;
