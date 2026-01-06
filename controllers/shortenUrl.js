const { nanoid } = require('nanoid');
const Url = require('../models/url');

const shortenUrl = async (req, res) => {
const { originalUrl } = req.body;
const base = process.env.BASE_URL;

const urlCode = nanoid(6);
try {
  let url = await Url.findOne({ originalUrl });
  if (url) {
      res.json(url);
    } else {
      const shortUrl = `${base}/${urlCode}`;
      url = new Url({ originalUrl, shortUrl, urlCode });
      await url.save();
      res.json(url);
    }
  } catch (err) {
    res.status(500).json('Server error');
  }
}
module.exports = shortenUrl;