import { ZingMp3 } from "zingmp3-api-full";
import { db } from "../config/db.js";

/** 1. Save song Zing vào DB nếu chưa có */
export const saveZingSong = async (req, res) => {
  try {
    const zingId = req.params.zingId;

    // Kiểm tra xem bài đã tồn tại trong DB chưa
    const [exists] = await db.query("SELECT * FROM songs WHERE id = ?", [
      zingId,
    ]);

    if (exists.length > 0) {
      return res.json({ message: "Song already exists", song: exists[0] });
    }

    // Gọi API Zing để lấy thông tin
    const info = await ZingMp3.getInfoSong(zingId);
    const song = info.data;

    // Lấy streaming URL
    const stream = await ZingMp3.getSong(zingId);

    // Lưu vào DB
    await db.query(
      `INSERT INTO songs (id, title, artist_id, genre, audio_url, thumbnail_url, source)
       VALUES (?, ?, ?, ?, ?, ?, 'zing')`,
      [
        zingId,
        song.title,
        null, // artist_id (sau này map nếu muốn)
        song.genres?.[0]?.name ?? null,
        stream.data[128], // URL 128kbps
        song.thumbnailM,
      ]
    );

    const [saved] = await db.query("SELECT * FROM songs WHERE id = ?", [
      zingId,
    ]);

    res.json({ message: "Saved to database", song: saved[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/** 2. User PLAY bài Zing */
export const playZingSong = async (req, res) => {
  try {
    const zingId = req.params.zingId;
    const userId = req.user.id;

    // Bước 1: Lưu song vào DB (nếu cần)
    await saveZingSong({ params: { zingId } }, { json: () => {} });

    // Bước 2: Ghi lịch sử nghe
    await db.query(
      `INSERT INTO listening_history (user_id, song_id, play_duration) VALUES (?, ?, ?)`,
      [userId, zingId, 0]
    );

    // Bước 3: Lấy URL stream
    const stream = await ZingMp3.getSong(zingId);
    const url = stream.data[128];

    // Bước 4: Lấy info để gửi cho frontend
    const info = await ZingMp3.getInfoSong(zingId);

    res.json({
      message: "Playing Zing song",
      streamingUrl: url,
      info: info.data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/** 3. Lấy chi tiết bài hát từ DB + Zing */
export const getZingSongFullInfo = async (req, res) => {
  try {
    const zingId = req.params.zingId;

    const [exists] = await db.query("SELECT * FROM songs WHERE id = ?", [
      zingId,
    ]);

    // Lấy metadata từ Zing
    const info = await ZingMp3.getInfoSong(zingId);

    res.json({
      database: exists[0] ?? null,
      zing: info.data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
