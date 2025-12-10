import express from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { createReport } from "../controllers/report.controller.js";

const router = express.Router();

router.post("/", requireAuth(), createReport);

export default router;
