import { db } from "../config/db.js";
import crypto from "crypto";
import fs from "fs";
import path from "path";

/**
 * Artist upload nhạc (local)
 */
export const uploadSong = async (req, res) => {
  try {
    const { title, artist_id, genre, release_year } = req.body;

    if (!req.file)
      return res.status(400).json({ message: "No audio file uploaded" });

    const audioPath = `/uploads/songs/${req.file.filename}`;

    const id = crypto.randomUUID(); // song_id

    await db.query(
      `INSERT INTO songs (id, title, artist_id, genre, release_year, audio_url, source)
       VALUES (?, ?, ?, ?, ?, ?, 'local')`,
      [id, title, artist_id, genre, release_year, audioPath]
    );

    res.json({ message: "Song uploaded", song_id: id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Lấy tất cả bài hát (local)
 */
export const getAllSongs = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT s.*, a.name AS artist_name
       FROM songs s
       LEFT JOIN artists a ON s.artist_id = a.id
       ORDER BY s.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Lấy chi tiết bài hát
 */
export const getSongById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      `SELECT s.*, a.name AS artist_name
       FROM songs s
       LEFT JOIN artists a ON s.artist_id = a.id
       WHERE s.id = ?`,
      [id]
    );

    if (!rows[0]) return res.status(404).json({ message: "Song not found" });

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * STREAM NHẠC LOCAL
 */
export const streamSong = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT audio_url FROM songs WHERE id = ?", [
      id,
    ]);

    if (!rows[0]) return res.status(404).json({ message: "Song not found" });

    const filePath = path.join(process.cwd(), rows[0].audio_url);

    if (!fs.existsSync(filePath))
      return res.status(404).json({ message: "Audio file not found" });

    res.setHeader("Content-Type", "audio/mpeg");
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
