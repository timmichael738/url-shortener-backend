
const Url = require('../models/url');

const redirectUrl = async (req, res) => {
    try {

        const { code } = req.params;

        const url = await Url.findOne({ urlCode: code });
        if (url) {
            url.clicks++;
            url.save();
            return res.redirect(url.originalUrl);
        } else {
            return res.status(404).json('No URL found');
        }
    } catch (err) {
        res.status(500).json('Server error');
    }
}
module.exports = redirectUrl;