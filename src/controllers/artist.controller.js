import { db } from "../config/db.js";

/**
 * ADMIN tạo nghệ sĩ mới
 * hoặc dùng để tạo profile artist cho 1 user sẵn có
 */
export const createArtist = async (req, res) => {
  try {
    const { name, biography, zing_id, user_id, type } = req.body;

    let avatarUrl = null;
    if (req.file) {
      avatarUrl = `/uploads/images/${req.file.filename}`;
    }

    const [result] = await db.query(
      `INSERT INTO artists (name, type, zing_id, biography, avatar_url, user_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        type ?? "local",
        zing_id ?? null,
        biography ?? null,
        avatarUrl,
        user_id ?? null,
      ]
    );

    res.json({
      message: "Artist created",
      artist_id: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Lấy danh sách nghệ sĩ (dùng cho trang khám phá nghệ sĩ)
 */
export const getArtists = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, type, avatar_url, created_at FROM artists ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Lấy chi tiết 1 nghệ sĩ
 */
export const getArtistById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM artists WHERE id = ?", [id]);
    if (!rows[0]) return res.status(404).json({ message: "Artist not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Lấy các bài hát thuộc 1 nghệ sĩ
 */
export const getArtistSongs = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      `SELECT s.* 
       FROM songs s
       WHERE s.artist_id = ?
       ORDER BY s.created_at DESC`,
      [id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Cập nhật thông tin nghệ sĩ
 * - Admin có thể sửa mọi artist
 * - Artist user chỉ được sửa artist profile của chính mình (nếu có user_id match)
 */
export const updateArtist = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, biography } = req.body;

    // Lấy artist hiện tại
    const [rows] = await db.query("SELECT * FROM artists WHERE id = ?", [id]);
    const artist = rows[0];
    if (!artist) return res.status(404).json({ message: "Artist not found" });

    // Nếu user là artist thường → chỉ cho sửa artist của chính họ
    if (req.user.role === "artist" && artist.user_id !== req.user.id) {
      return res.status(403).json({ message: "Not your artist profile" });
    }

    let avatarUrl = artist.avatar_url;
    if (req.file) {
      avatarUrl = `/uploads/images/${req.file.filename}`;
    }

    await db.query(
      `UPDATE artists
       SET name = ?, biography = ?, avatar_url = ?
       WHERE id = ?`,
      [name ?? artist.name, biography ?? artist.biography, avatarUrl, id]
    );

    res.json({ message: "Artist updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
