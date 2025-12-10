import { db } from "../config/db.js";

export const createAlbum = async (req, res) => {
  try {
    const artistUserId = req.user.id;
    const { title, thumbnail_url, release_year } = req.body;

    // Get artist_id từ users → artists
    const [artist] = await db.query(
      "SELECT id FROM artists WHERE user_id = ?",
      [artistUserId]
    );

    if (!artist[0])
      return res.status(404).json({ message: "Artist profile not found" });

    const artistId = artist[0].id;

    await db.query(
      "INSERT INTO albums (title, artist_id, thumbnail_url, release_year) VALUES (?, ?, ?, ?)",
      [title, artistId, thumbnail_url, release_year]
    );

    res.json({ message: "Album created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getAlbumsByArtist = async (req, res) => {
  try {
    const { artistId } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM albums WHERE artist_id = ? ORDER BY created_at DESC",
      [artistId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getAlbumDetail = async (req, res) => {
  try {
    const albumId = req.params.id;

    const [album] = await db.query("SELECT * FROM albums WHERE id = ?", [
      albumId,
    ]);

    if (!album[0]) return res.status(404).json({ message: "Album not found" });

    const [songs] = await db.query(
      `SELECT s.id, s.title, s.thumbnail_url, s.source 
       FROM album_songs as al
       JOIN songs s ON al.song_id = s.id
       WHERE al.album_id = ?`,
      [albumId]
    );

    res.json({
      album: album[0],
      songs,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addSongToAlbum = async (req, res) => {
  try {
    const { album_id, song_id } = req.body;

    if (!album_id || !song_id)
      return res
        .status(400)
        .json({ message: "album_id and song_id are required" });

    // Check album exists
    const [album] = await db.query("SELECT * FROM albums WHERE id = ?", [
      album_id,
    ]);
    if (!album[0]) return res.status(404).json({ message: "Album not found" });

    // Check song exists
    const [song] = await db.query("SELECT * FROM songs WHERE id = ?", [
      song_id,
    ]);
    if (!song[0]) return res.status(404).json({ message: "Song not found" });

    // Check if already in album
    const [exists] = await db.query(
      "SELECT * FROM album_songs WHERE album_id = ? AND song_id = ?",
      [album_id, song_id]
    );
    if (exists.length > 0)
      return res.status(400).json({ message: "Song already in album" });

    await db.query(
      "INSERT INTO album_songs (album_id, song_id) VALUES (?, ?)",
      [album_id, song_id]
    );

    res.json({ message: "Song added to album" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const removeSongFromAlbum = async (req, res) => {
  try {
    const { album_id, song_id } = req.body;

    await db.query(
      "DELETE FROM album_songs WHERE album_id = ? AND song_id = ?",
      [album_id, song_id]
    );

    res.json({ message: "Song removed from album" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
