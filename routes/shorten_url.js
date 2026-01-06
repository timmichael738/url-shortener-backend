const express = require('express');
const shortenUrl = require('../controllers/shortenUrl');
const router = express.Router();

router.post('/shorten', shortenUrl);

module.exports = router;