import { db } from "../config/db.js";

/**
 * Tạo playlist mới cho user hiện tại
 */
export const createPlaylist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, is_public, thumbnail_url } = req.body;

    if (!name) return res.status(400).json({ message: "Name is required" });

    const [result] = await db.query(
      `INSERT INTO playlists (user_id, name, is_public, thumbnail_url)
       VALUES (?, ?, ?, ?)`,
      [userId, name, is_public ?? true, thumbnail_url ?? null]
    );

    res.json({
      message: "Playlist created",
      playlist_id: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Lấy tất cả playlist của user hiện tại
 */
export const getMyPlaylists = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      `SELECT id, name, is_public, thumbnail_url, created_at
       FROM playlists
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Lấy chi tiết 1 playlist + danh sách bài hát
 * Dùng cho trang Playlist Detail
 */
export const getPlaylistById = async (req, res) => {
  try {
    const playlistId = req.params.id;

    // Lấy thông tin playlist
    const [pRows] = await db.query(
      `SELECT p.*, u.username AS owner_name
       FROM playlists p
       JOIN users u ON p.user_id = u.id
       WHERE p.id = ?`,
      [playlistId]
    );

    const playlist = pRows[0];
    if (!playlist)
      return res.status(404).json({ message: "Playlist not found" });

    // Lấy danh sách bài hát trong playlist
    const [songs] = await db.query(
      `SELECT 
          s.id,
          s.title,
          s.artist_id,
          a.name AS artist_name,
          s.thumbnail_url,
          s.source,
          s.genre,
          s.duration,
          pi.added_at
       FROM playlist_items pi
       JOIN songs s ON pi.song_id = s.id
       LEFT JOIN artists a ON s.artist_id = a.id
       WHERE pi.playlist_id = ?
       ORDER BY pi.added_at DESC`,
      [playlistId]
    );

    res.json({
      playlist,
      songs,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Thêm bài hát (local hoặc Zing) vào playlist
 * YÊU CẦU: song_id đã tồn tại trong bảng songs
 */
export const addSongToPlaylist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { playlist_id, song_id } = req.body;

    if (!playlist_id || !song_id) {
      return res
        .status(400)
        .json({ message: "playlist_id and song_id are required" });
    }

    // Kiểm tra playlist thuộc về user hiện tại (hoặc user là admin)
    const [pRows] = await db.query("SELECT * FROM playlists WHERE id = ?", [
      playlist_id,
    ]);
    const playlist = pRows[0];
    if (!playlist)
      return res.status(404).json({ message: "Playlist not found" });

    if (playlist.user_id !== userId && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "You are not the owner of this playlist" });
    }

    // Kiểm tra song tồn tại
    const [sRows] = await db.query("SELECT id FROM songs WHERE id = ?", [
      song_id,
    ]);
    if (!sRows[0]) {
      return res.status(404).json({ message: "Song not found in database" });
    }

    // Kiểm tra đã tồn tại trong playlist chưa
    const [exists] = await db.query(
      "SELECT * FROM playlist_items WHERE playlist_id = ? AND song_id = ?",
      [playlist_id, song_id]
    );
    if (exists.length > 0) {
      return res.status(400).json({ message: "Song already in playlist" });
    }

    await db.query(
      `INSERT INTO playlist_items (playlist_id, song_id)
       VALUES (?, ?)`,
      [playlist_id, song_id]
    );

    res.json({ message: "Song added to playlist" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Xóa 1 bài hát khỏi playlist
 */
export const removeSongFromPlaylist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { playlistId, songId } = req.params;

    const [pRows] = await db.query("SELECT * FROM playlists WHERE id = ?", [
      playlistId,
    ]);
    const playlist = pRows[0];
    if (!playlist)
      return res.status(404).json({ message: "Playlist not found" });

    if (playlist.user_id !== userId && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "You are not the owner of this playlist" });
    }

    await db.query(
      "DELETE FROM playlist_items WHERE playlist_id = ? AND song_id = ?",
      [playlistId, songId]
    );

    res.json({ message: "Song removed from playlist" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Xóa playlist (chỉ owner hoặc admin)
 */
export const deletePlaylist = async (req, res) => {
  try {
    const userId = req.user.id;
    const playlistId = req.params.id;

    const [pRows] = await db.query("SELECT * FROM playlists WHERE id = ?", [
      playlistId,
    ]);
    const playlist = pRows[0];
    if (!playlist)
      return res.status(404).json({ message: "Playlist not found" });

    if (playlist.user_id !== userId && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "You are not the owner of this playlist" });
    }

    // Xóa items trước rồi xóa playlist
    await db.query("DELETE FROM playlist_items WHERE playlist_id = ?", [
      playlistId,
    ]);
    await db.query("DELETE FROM playlists WHERE id = ?", [playlistId]);

    res.json({ message: "Playlist deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
