import { db } from "../config/db.js";

/**
 * Ghi lịch sử nghe (dùng cho local hoặc zing)
 */
export const addHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { song_id, play_duration } = req.body;

    if (!song_id)
      return res.status(400).json({ message: "song_id is required" });

    await db.query(
      `INSERT INTO listening_history (user_id, song_id, play_duration)
       VALUES (?, ?, ?)`,
      [userId, song_id, play_duration ?? 0]
    );

    res.json({ message: "History added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Lấy lịch sử nghe của user
 */
export const getMyHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      `SELECT 
          h.id,
          h.song_id,
          h.created_at,
          s.title,
          s.thumbnail_url,
          s.artist_id,
          s.source,
          a.name AS artist_name
       FROM listening_history h
       JOIN songs s ON h.song_id = s.id
       LEFT JOIN artists a ON s.artist_id = a.id
       WHERE h.user_id = ?
       ORDER BY h.created_at DESC
       LIMIT 50`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Xóa 1 record lịch sử
 */
export const deleteHistoryItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const id = req.params.id;

    await db.query(
      `DELETE FROM listening_history 
       WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    res.json({ message: "History item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Clear toàn bộ lịch sử
 */
export const clearHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    await db.query(`DELETE FROM listening_history WHERE user_id = ?`, [userId]);

    res.json({ message: "All history cleared" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
