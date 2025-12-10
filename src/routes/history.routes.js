import express from "express";
import {
  addHistory,
  getMyHistory,
  deleteHistoryItem,
  clearHistory,
} from "../controllers/history.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", requireAuth(), addHistory);
router.get("/", requireAuth(), getMyHistory);
router.delete("/:id", requireAuth(), deleteHistoryItem);
router.delete("/", requireAuth(), clearHistory);

export default router;
