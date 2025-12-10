import { db } from "../config/db.js";

export const autoNextSong = async (req, res) => {
  try {
    const { songId } = req.params;

    // 1. Lấy thông tin bài hát hiện tại
    const [[song]] = await db.query("SELECT * FROM songs WHERE id = ?", [
      songId,
    ]);

    if (!song) return res.json({ message: "Song not found" });

    // RULE 1 — Bài khác cùng nghệ sĩ
    const [sameArtist] = await db.query(
      `SELECT * FROM songs 
       WHERE artist_id = ? AND id != ? 
       ORDER BY RAND()
       LIMIT 1`,
      [song.artist_id, songId]
    );

    if (sameArtist.length > 0) return res.json(sameArtist[0]);

    // RULE 2 — Cùng thể loại
    const [sameGenre] = await db.query(
      `SELECT * FROM songs 
       WHERE genre = ? AND id != ? 
       ORDER BY RAND()
       LIMIT 1`,
      [song.genre, songId]
    );

    if (sameGenre.length > 0) return res.json(sameGenre[0]);

    // RULE 3 — Bài phổ biến (dựa vào lượt nghe)
    const [popular] = await db.query(
      `SELECT s.*, COUNT(h.id) AS listens
       FROM songs s
       LEFT JOIN listening_history h ON s.id = h.song_id
       GROUP BY s.id
       ORDER BY listens DESC
       LIMIT 1`
    );

    if (popular.length > 0) return res.json(popular[0]);

    // RULE 4 — Random fallback
    const [random] = await db.query(
      "SELECT * FROM songs ORDER BY RAND() LIMIT 1"
    );

    return res.json(random[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const recommendContentBased = async (req, res) => {
  res.json({ message: "Content-based ML sẽ làm sau khi train model" });
};
export const recommendForUser = async (req, res) => {
  res.json({ message: "User-based ML sẽ làm sau khi train model" });
};
