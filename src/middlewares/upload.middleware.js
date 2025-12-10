import multer from "multer";
import path from "path";

// Upload SONG : up bài hát lên
const songStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/songs");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-song" + path.extname(file.originalname));
  },
});

export const uploadSong = multer({ storage: songStorage });

// Upload IMAGE : up ảnh : avatar, thumbnail...
const imageStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/images");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-img" + path.extname(file.originalname));
  },
});

export const uploadImage = multer({ storage: imageStorage });
