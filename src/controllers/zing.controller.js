import { ZingMp3 } from "zingmp3-api-full";

export const getSong = async (req, res) => {
  try {
    const data = await ZingMp3.getSong(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSongInfo = async (req, res) => {
  try {
    const data = await ZingMp3.getInfoSong(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getPlaylist = async (req, res) => {
  try {
    const data = await ZingMp3.getDetailPlaylist(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const search = async (req, res) => {
  try {
    const { keyword } = req.query;
    const data = await ZingMp3.search(keyword);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getHome = async (req, res) => {
  try {
    const data = await ZingMp3.getHome();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
