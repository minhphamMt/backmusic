import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import adminRoutes from "./routes/admin.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import albumRoutes from "./routes/album.routes.js";
import likeRoutes from "./routes/like.routes.js";
import followRoutes from "./routes/follow.routes.js";
import historyRoutes from "./routes/history.routes.js";
import searchRoutes from "./routes/search.routes.js";
import playlistRoutes from "./routes/playlist.routes.js";
import zingIntegrationRoutes from "./routes/zingIntegration.routes.js";
import zingRoutes from "./routes/zing.routes.js";
import authRoutes from "./routes/auth.routes.js";
import artistRoutes from "./routes/artist.routes.js";
import songRoutes from "./routes/song.routes.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Serve file uploads (local)
app.use("/uploads", express.static("uploads"));

// Gắn routes
app.use("/api/zing", zingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/artist", artistRoutes);
app.use("/api/songs", songRoutes);
app.use("/api/zing-integration", zingIntegrationRoutes);
app.use("/api/playlist", playlistRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/artist/follow", followRoutes);
app.use("/api/album", albumRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);
export default app;
