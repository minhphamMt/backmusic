import express from "express";
import {
  searchAll,
  getSearchHistory,
  deleteSearchHistoryItem,
  clearSearchHistory,
} from "../controllers/search.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", requireAuth(["user", "artist", "admin"]), searchAll);
router.get("/history", requireAuth(), getSearchHistory);
router.delete("/history/:id", requireAuth(), deleteSearchHistoryItem);
router.delete("/history", requireAuth(), clearSearchHistory);

export default router;
