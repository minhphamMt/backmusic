import { db } from "../config/db.js";

export const getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, username, email, role FROM users"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    const { id } = req.params;

    await db.query("UPDATE users SET role = ? WHERE id = ?", [role, id]);
    res.json({ message: "Role updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const banUser = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("UPDATE users SET is_banned = 1 WHERE id = ?", [id]);

    res.json({ message: "User banned" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM users WHERE id = ?", [id]);

    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CONTENT MANAGEMENT
export const getAllSongs = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.id, s.title, s.source, a.name AS artist
      FROM songs s
      LEFT JOIN artists a ON a.id = s.artist_id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const deleteSong = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM songs WHERE id = ?", [id]);
    res.json({ message: "Song deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getAllAlbums = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM albums");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const deleteAlbum = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM albums WHERE id = ?", [id]);
    res.json({ message: "Album deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getAllArtists = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM artists");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const deleteArtist = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM artists WHERE id = ?", [id]);
    res.json({ message: "Artist deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
//report
export const getAllReports = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT r.id, r.target_type, r.target_id, r.reason, r.created_at,
              u.username AS reporter
       FROM reports r
       JOIN users u ON r.user_id = u.id
       ORDER BY r.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM reports WHERE id = ?", [id]);

    res.json({ message: "Report removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
