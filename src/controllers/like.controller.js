import { db } from "../config/db.js";

/**
 * LIKE a song
 */
export const likeSong = async (req, res) => {
  try {
    const userId = req.user.id;
    const { song_id } = req.body;

    if (!song_id)
      return res.status(400).json({ message: "song_id is required" });

    // Check song exists
    const [song] = await db.query("SELECT * FROM songs WHERE id = ?", [
      song_id,
    ]);
    if (!song[0]) return res.status(404).json({ message: "Song not found" });

    // Check if already liked
    const [exists] = await db.query(
      "SELECT * FROM song_likes WHERE user_id = ? AND song_id = ?",
      [userId, song_id]
    );
    if (exists.length > 0)
      return res.status(400).json({ message: "Already liked" });

    await db.query("INSERT INTO song_likes (user_id, song_id) VALUES (?, ?)", [
      userId,
      song_id,
    ]);

    res.json({ message: "Song liked" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * UNLIKE a song
 */
export const unlikeSong = async (req, res) => {
  try {
    const userId = req.user.id;
    const { song_id } = req.body;

    if (!song_id)
      return res.status(400).json({ message: "song_id is required" });

    await db.query("DELETE FROM song_likes WHERE user_id = ? AND song_id = ?", [
      userId,
      song_id,
    ]);

    res.json({ message: "Song unliked" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET liked songs
 */
export const getLikedSongs = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      `SELECT 
         s.id, s.title, s.thumbnail_url, s.source,
         a.name AS artist_name
       FROM song_likes l
       JOIN songs s ON l.song_id = s.id
       LEFT JOIN artists a ON s.artist_id = a.id
       WHERE l.user_id = ?
       ORDER BY l.created_at DESC`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Check if a song is liked
 */
export const isSongLiked = async (req, res) => {
  try {
    const userId = req.user.id;
    const songId = req.params.song_id;

    const [rows] = await db.query(
      "SELECT * FROM song_likes WHERE user_id = ? AND song_id = ?",
      [userId, songId]
    );

    res.json({ liked: rows.length > 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
