import { db } from "../config/db.js";

/**
 * FOLLOW artist
 */
export const followArtist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { artist_id } = req.body;

    if (!artist_id)
      return res.status(400).json({ message: "artist_id is required" });

    const [exists] = await db.query(
      "SELECT * FROM artist_follows WHERE user_id = ? AND artist_id = ?",
      [userId, artist_id]
    );

    if (exists.length > 0)
      return res.status(400).json({ message: "Already followed" });

    await db.query(
      "INSERT INTO artist_follows (user_id, artist_id) VALUES (?, ?)",
      [userId, artist_id]
    );

    res.json({ message: "Artist followed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * UNFOLLOW artist
 */
export const unfollowArtist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { artist_id } = req.body;

    if (!artist_id)
      return res.status(400).json({ message: "artist_id is required" });

    await db.query(
      "DELETE FROM artist_follows WHERE user_id = ? AND artist_id = ?",
      [userId, artist_id]
    );

    res.json({ message: "Artist unfollowed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET artists user is following
 */
export const getFollowingArtists = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      `SELECT 
         a.id, a.name, a.avatar_url, a.biography
       FROM artist_follows f
       JOIN artists a ON f.artist_id = a.id
       WHERE f.user_id = ?
       ORDER BY f.created_at DESC`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET followers of an artist
 */
export const getArtistFollowers = async (req, res) => {
  try {
    const artistId = req.params.artist_id;

    const [rows] = await db.query(
      `SELECT 
         u.id, u.username, u.avatar_url
       FROM artist_follows f
       JOIN users u ON f.user_id = u.id
       WHERE f.artist_id = ?`,
      [artistId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
