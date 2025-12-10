import { db } from "../config/db.js";

// Summary: total songs, listens, followers
export const getArtistSummary = async (req, res) => {
  try {
    const { artistId } = req.params;

    // Total songs
    const [[songCount]] = await db.query(
      "SELECT COUNT(*) AS total_songs FROM songs WHERE artist_id = ?",
      [artistId]
    );

    // Total listening count
    const [[listenCount]] = await db.query(
      `SELECT COUNT(*) AS total_listens 
       FROM listening_history h
       JOIN songs s ON h.song_id = s.id
       WHERE s.artist_id = ?`,
      [artistId]
    );

    // Followers count
    const [[followers]] = await db.query(
      "SELECT COUNT(*) AS total_followers FROM artist_follows WHERE artist_id = ?",
      [artistId]
    );

    res.json({
      songs: songCount.total_songs,
      total_listens: listenCount.total_listens,
      followers: followers.total_followers,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getArtistTopSongs = async (req, res) => {
  try {
    const { artistId } = req.params;

    const [rows] = await db.query(
      `SELECT 
         s.id, s.title, s.thumbnail_url,
         COUNT(h.id) AS listens
       FROM songs s
       LEFT JOIN listening_history h ON h.song_id = s.id
       WHERE s.artist_id = ?
       GROUP BY s.id
       ORDER BY listens DESC
       LIMIT 10`,
      [artistId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getArtistFollowersGraph = async (req, res) => {
  try {
    const { artistId } = req.params;

    const [rows] = await db.query(
      `SELECT 
         DATE(followed_at) AS date,
         COUNT(*) AS count
       FROM artist_follows
       WHERE artist_id = ?
       GROUP BY DATE(followed_at)
       ORDER BY date ASC`,
      [artistId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
