import express from "express";
import {
  getSong,
  getSongInfo,
  getPlaylist,
  search,
  getHome,
} from "../controllers/zing.controller.js";

const router = express.Router();

router.get("/song/:id", getSong);
router.get("/song/info/:id", getSongInfo);
router.get("/playlist/:id", getPlaylist);
router.get("/search", search);
router.get("/home", getHome);

export default router;
