import { db } from "../config/db.js";
import { ZingMp3 } from "zingmp3-api-full";

/**
 * SEARCH (Local + Zing)
 */
export const searchAll = async (req, res) => {
  try {
    const keyword = req.query.keyword;
    const userId = req.user?.id || null;

    if (!keyword)
      return res.status(400).json({ message: "Keyword is required" });

    // 1) Search local songs
    const [localSongs] = await db.query(
      `SELECT id, title, thumbnail_url, source 
       FROM songs 
       WHERE title LIKE ? LIMIT 10`,
      [`%${keyword}%`]
    );

    // 2) Search on Zing
    const zingResult = await ZingMp3.search(keyword);

    const zingSongs = zingResult.data.songs?.slice(0, 10) || [];

    // 3) Save search history if user logged in
    if (userId) {
      await db.query(
        `INSERT INTO search_history (user_id, keyword, result_type, result_id)
         VALUES (?, ?, ?, ?)`,
        [userId, keyword, "song", null]
      );
    }

    return res.json({
      keyword,
      local: localSongs,
      zing: zingSongs,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET recent search history
 */
export const getSearchHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      `SELECT * FROM search_history 
       WHERE user_id = ?
       ORDER BY created_at DESC 
       LIMIT 20`,
      [userId]
    );

    return res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * DELETE 1 search history item
 */
export const deleteSearchHistoryItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const id = req.params.id;

    await db.query(
      `DELETE FROM search_history 
       WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    res.json({ message: "History deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * CLEAR ALL search history for user
 */
export const clearSearchHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    await db.query(`DELETE FROM search_history WHERE user_id = ?`, [userId]);

    res.json({ message: "All history cleared" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
